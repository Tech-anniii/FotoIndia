"use server";

import type {
   BookingInquiryInput,
  BookingStatus,
  GalleryItemInput,
  HomepageHeroSlideInput,
  HomepageHeroSlideUpdate,
  ServiceInput,
  CoupleAlbumInput,
  CoupleAlbumImageInput,
  FilmInput,
} from "@/lib/cms-types";
import {
  createCoupleAlbum,
  updateCoupleAlbum,
  deleteCoupleAlbum,
  addCoupleAlbumImages,
  updateCoupleAlbumImageOrder,
  deleteCoupleAlbumImage,
} from "@/lib/supabase/albums";

import {
  createFilm,
  updateFilm,
  deleteFilm,
  setFeaturedFilm,
  setFeaturedServiceHeroFilm,
} from "@/lib/supabase/films";
import { updateBookingStatus } from "@/lib/supabase/bookings";
import { requireAdministratorClient } from "@/lib/supabase/admin";
import {
  createGalleryItem,
  deleteGalleryItem,
  updateGalleryItem,
} from "@/lib/supabase/gallery";
import {
  createService,
  deleteService,
  updateService,
} from "@/lib/supabase/services";
import {
  createHomepageHeroSlides,
  deleteHomepageHeroSlide,
  getHomepageHeroSlide,
  updateHomepageHeroSlide,
} from "@/lib/supabase/homepage-hero";
import { deleteStorageImages, getStoragePath } from "@/lib/supabase/storage";


import { createClient } from "@/lib/supabase/server";
import { createBookingInquiry } from "@/lib/supabase/bookings";

async function runMutation<T>(
  name: string,
  operation: () => Promise<T>,
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error(`Admin ${name} failed.`, {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    throw new Error(`Unable to ${name}. Please try again.`);
  }
}

const HOMEPAGE_HERO_IMAGE_PATH =
  /^homepage-hero\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.(?:jpe?g|png|webp|avif)$/i;

function validateHomepageHeroSlideInput(input: HomepageHeroSlideInput) {
  if (
    !input ||
    typeof input.imageUrl !== "string" ||
    typeof input.imagePath !== "string" ||
    !HOMEPAGE_HERO_IMAGE_PATH.test(input.imagePath) ||
    getStoragePath(input.imageUrl) !== input.imagePath
  ) {
    throw new Error("Invalid homepage hero image or storage path.");
  }

  if (typeof input.alt !== "string" || input.alt.length > 500) {
    throw new Error("Homepage hero alt text must be 500 characters or fewer.");
  }

  if (
    !Number.isSafeInteger(input.sortOrder) ||
    input.sortOrder < 0 ||
    input.sortOrder > 2_147_483_647
  ) {
    throw new Error("Invalid homepage hero display order.");
  }

  if (typeof input.isPublished !== "boolean") {
    throw new Error("Invalid homepage hero publication status.");
  }
}

function validateHomepageHeroSlideUpdate(input: HomepageHeroSlideUpdate) {
  if (
    !input ||
    typeof input.alt !== "string" ||
    input.alt.length > 500
  ) {
    throw new Error("Homepage hero alt text must be 500 characters or fewer.");
  }

  if (
    !Number.isSafeInteger(input.sortOrder) ||
    input.sortOrder < 0 ||
    input.sortOrder > 2_147_483_647
  ) {
    throw new Error("Invalid homepage hero display order.");
  }

  if (typeof input.isPublished !== "boolean") {
    throw new Error("Invalid homepage hero publication status.");
  }
}

export async function createServiceAction(input: ServiceInput) {
  const client = await requireAdministratorClient();
  return runMutation("create service", () => createService(client, input));
}

export async function updateServiceAction(
  id: string,
  input: ServiceInput,
) {
  const client = await requireAdministratorClient();
  return runMutation("update service", () => updateService(client, id, input));
}

export async function deleteServiceAction(id: string) {
  const client = await requireAdministratorClient();
  return runMutation("delete service", () => deleteService(client, id));
}

export async function createGalleryItemAction(input: GalleryItemInput) {
  const client = await requireAdministratorClient();
  return runMutation("create gallery item", () =>
    createGalleryItem(client, input),
  );
}

export async function updateGalleryItemAction(
  id: string,
  input: GalleryItemInput,
) {
  const client = await requireAdministratorClient();
  return runMutation("update gallery item", () =>
    updateGalleryItem(client, id, input),
  );
}

export async function deleteGalleryItemAction(id: string) {
  const client = await requireAdministratorClient();
  return runMutation("delete gallery item", () =>
    deleteGalleryItem(client, id),
  );
}

export async function createHomepageHeroSlidesAction(
  inputs: HomepageHeroSlideInput[],
) {
  const client = await requireAdministratorClient();

  if (!Array.isArray(inputs) || inputs.length === 0) {
    throw new Error("Select at least one homepage hero image.");
  }

  inputs.forEach(validateHomepageHeroSlideInput);

  return runMutation("create homepage hero slides", () =>
    createHomepageHeroSlides(client, inputs),
  );
}

export async function updateHomepageHeroSlideAction(
  id: string,
  input: HomepageHeroSlideUpdate,
) {
  const client = await requireAdministratorClient();
  validateHomepageHeroSlideUpdate(input);

  return runMutation("update homepage hero slide", () =>
    updateHomepageHeroSlide(client, id, input),
  );
}

export async function deleteHomepageHeroSlideAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("delete homepage hero slide", async () => {
    const slide = await getHomepageHeroSlide(client, id);

    if (!slide) {
      throw new Error("Homepage hero slide was not found.");
    }

    if (getStoragePath(slide.imageUrl) !== slide.imagePath) {
      throw new Error("The slide image path could not be validated.");
    }

    const deletedSlide = await deleteHomepageHeroSlide(client, id);

    try {
      await deleteStorageImages(client, [deletedSlide.imageUrl]);
      return { storageRemoved: true };
    } catch (cleanupError) {
      console.error("Homepage hero image cleanup failed.", {
        slideId: deletedSlide.id,
        errorName:
          cleanupError instanceof Error
            ? cleanupError.name
            : "UnknownError",
      });

      return {
        storageRemoved: false,
        warning:
          cleanupError instanceof Error
            ? cleanupError.message
            : "The slide was deleted, but its image could not be removed from storage.",
      };
    }
  });
}

export async function submitBookingInquiryAction(
  input: BookingInquiryInput,
) {
  const fullName = input.fullName?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";
  const email = input.email?.trim().toLowerCase() ?? "";
  const serviceId = input.serviceId?.trim() ?? "";
  const eventType = input.eventType?.trim() ?? "";
  const eventDate = input.eventDate?.trim() ?? "";
  const eventLocation = input.eventLocation?.trim() ?? "";
  const budgetRange = input.budgetRange?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (fullName.length < 2 || fullName.length > 100) {
    throw new Error("Please enter a valid name.");
  }

  const digits = phone.replace(/\D/g, "");

  if (
    !/^\+?[\d\s().-]+$/.test(phone) ||
    digits.length < 7 ||
    digits.length > 15
  ) {
    throw new Error("Please enter a valid phone number.");
  }

  if (
    email.length > 254 ||
    (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  ) {
    throw new Error("Please enter a valid email address.");
  }

  if (!serviceId) {
    throw new Error("Please select a photography service.");
  }

  if (eventType.length > 100 || eventLocation.length > 250) {
    throw new Error("Please check your event details.");
  }

  if (budgetRange.length > 50 || message.length > 3000) {
    throw new Error("Some information is too long.");
  }

  if (eventDate) {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eventDate);

  if (!dateMatch) {
    throw new Error("Please enter a valid event date.");
  }

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    throw new Error("Please enter a valid event date.");
  }
}

  const client = await createClient();

  // Verify the service exists and obtain its actual title.
  const { data: service, error: serviceError } = await client
    .from("services")
    .select("id, title")
    .eq("id", serviceId)
    .maybeSingle();

  if (serviceError || !service) {
    throw new Error("The selected service is unavailable. Please refresh and try again.");
  }

  await createBookingInquiry(client, {
    fullName,
    phone,
    email,
    serviceId,
    serviceTitle: service.title,
    eventType,
    eventDate,
    eventLocation,
    budgetRange,
    message,
  });

  return { success: true };
}

const bookingStatuses: BookingStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Completed",
  "Cancelled",
];

export async function updateBookingStatusAction(
  id: string,
  status: BookingStatus,
) {
  const client = await requireAdministratorClient();

  if (
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
  ) {
    throw new Error("Invalid booking ID.");
  }

  if (!bookingStatuses.includes(status)) {
    throw new Error("Invalid booking status.");
  }

  return runMutation("update booking status", () =>
    updateBookingStatus(client, id, status),
  );
}

// Couple album actions

export async function createCoupleAlbumAction(input: CoupleAlbumInput) {
  const client = await requireAdministratorClient();

  return runMutation("create couple album", () =>
    createCoupleAlbum(client, input),
  );
}

export async function updateCoupleAlbumAction(
  id: string,
  input: CoupleAlbumInput,
) {
  const client = await requireAdministratorClient();

  return runMutation("update couple album", () =>
    updateCoupleAlbum(client, id, input),
  );
}

export async function deleteCoupleAlbumAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("delete couple album", () =>
    deleteCoupleAlbum(client, id),
  );
}

export async function addCoupleAlbumImagesAction(
  images: CoupleAlbumImageInput[],
) {
  const client = await requireAdministratorClient();

  return runMutation("add couple album images", () =>
    addCoupleAlbumImages(client, images),
  );
}

export async function updateCoupleAlbumImageOrderAction(
  id: string,
  sortOrder: number,
) {
  const client = await requireAdministratorClient();

  return runMutation("update album image order", () =>
    updateCoupleAlbumImageOrder(client, id, sortOrder),
  );
}

export async function deleteCoupleAlbumImageAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("delete album image", () =>
    deleteCoupleAlbumImage(client, id),
  );
}

// Film actions

export async function createFilmAction(input: FilmInput) {
  const client = await requireAdministratorClient();

  return runMutation("create film", () => createFilm(client, input));
}

export async function updateFilmAction(id: string, input: FilmInput) {
  const client = await requireAdministratorClient();

  return runMutation("update film", () => updateFilm(client, id, input));
}

export async function deleteFilmAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("delete film", () => deleteFilm(client, id));
}

export async function setFeaturedFilmAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("set featured film", () =>
    setFeaturedFilm(client, id),
  );
}

export async function setFeaturedServiceHeroFilmAction(id: string) {
  const client = await requireAdministratorClient();

  return runMutation("set service hero featured film", () =>
    setFeaturedServiceHeroFilm(client, id),
  );
}