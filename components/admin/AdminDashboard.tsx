"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  createGalleryItemAction,
  createServiceAction,
  deleteGalleryItemAction,
  deleteServiceAction,
  updateGalleryItemAction,
  updateServiceAction,
} from "@/app/admin/actions";
import { getGallery } from "@/lib/supabase/gallery";
import { getServices } from "@/lib/supabase/services";
import { isValidServiceSlug } from "@/lib/service-slug";
import type {
  BlogPost,
  BookingInquiry,
  GalleryItem,
  GalleryItemInput,
  Service,
  ServiceInput,
} from "@/lib/cms-types";
import { businessInfo } from "@/lib/site";

import ImageUpload from "@/components/admin/ImageUpload";

import {
  deleteStorageImages,
  findOrphanedStorageImages,
  deleteOrphanedStorageImages,
  getStoragePath,
  type OrphanedStorageImage,
} from "@/lib/supabase/storage";

import Bookings from "@/components/admin/Bookings";
import { getBookingInquiries } from "@/lib/supabase/bookings";
import AlbumsManager from "@/components/admin/AlbumsManager";
import FilmsManager from "@/components/admin/FilmsManager";
import { getAdminBlogPosts } from "@/lib/supabase/blog";
import BlogManager from "@/components/admin/BlogManager";
import AboutPageMediaManager from "@/components/admin/AboutPageMediaManager";

import AboutTeamManager from "@/components/admin/AboutTeamManager";
import AboutTeamImageSelector from "@/components/admin/AboutTeamImageSelector";
import HomepageHeroManager from "@/components/admin/HomepageHeroManager";
import { getHomepageHeroSlides } from "@/lib/supabase/homepage-hero";
import StorageManager from "@/components/admin/StorageManager";

type Section =
  | "dashboard"
  | "homepage-hero"
  | "services"
  | "gallery"
  | "albums"
  | "films"
  | "bookings"
  | "blog"
  | "about"
  | "storage";
const sectionLabels: Record<Section, string> = {
  dashboard: "Dashboard",
  "homepage-hero": "Homepage Hero Carousel",
  services: "Services",
  gallery: "Gallery",
  albums: "Albums",
  films: "Films",
  bookings: "Bookings",
  blog: "Blog",
  about: "About",
  storage: "Storage",
};
type ValidationError = {
  field: "service-title" | "service-slug" | "gallery-title" | "gallery-service";
  message: string;
};
const categories = [
  "Wedding",
  "Pre Wedding",
  "Maternity",
  "Baby",
  "Birthday",
  "Engagement",
  "Events",
  "Corporate",
  "Portrait",
  "Fashion",
  "Newborn",
  "Family",
  "Other",
];
const emptyService = (): ServiceInput => ({
  title: "",
  slug: "",
  description: "",
  image: "",
  alt: "",
  featured: false,
});
const emptyGallery = (serviceId = ""): GalleryItemInput => ({
  title: "",
  category: "Wedding",
  serviceId,
  image: "",
  alt: "",
  featured: false,
});

export default function AdminDashboard() {
  const router = useRouter();
  const [client] = useState(() => createClient());
  const [section, setSection] = useState<Section>("dashboard");
  const [services, setServices] = useState<Service[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [bookings, setBookings] = useState<BookingInquiry[]>([]);
  const [serviceForm, setServiceForm] = useState<ServiceInput>(emptyService());
  const [galleryForm, setGalleryForm] =
    useState<GalleryItemInput>(emptyGallery());
  const [editingService, setEditingService] = useState<string | null>(null);
  const [editingGallery, setEditingGallery] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [validationError, setValidationError] =
    useState<ValidationError | null>(null);

  const [previewingImages, setPreviewingImages] = useState(false);
  const [deletingImages, setDeletingImages] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [orphanedImages, setOrphanedImages] = useState<OrphanedStorageImage[]>(
    [],
  );
  const [selectedImagePaths, setSelectedImagePaths] = useState<string[]>([]);

  function clearValidationError(field: ValidationError["field"]) {
    setError("");
    setStatusMessage("");
    setValidationError((current) =>
      current?.field === field ? null : current,
    );
  }

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const [loadedServices, loadedGallery, loadedBookings] =
          await Promise.all([
            getServices(client),
            getGallery(client),
            getBookingInquiries(client),
          ]);
        setServices(loadedServices);
        setGallery(loadedGallery);
        setBookings(loadedBookings);
        setGalleryForm((current) =>
          current.serviceId ? current : emptyGallery(loadedServices[0]?.id),
        );
      } catch {
        setError("Unable to load CMS data. Refresh the page and try again.");
      } finally {
        setLoading(false);
      }
    }

    void loadData();
  }, [client]);

  async function submitService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatusMessage("");
    setValidationError(null);

    const input = {
      ...serviceForm,
      title: serviceForm.title.trim(),
      slug: serviceForm.slug.toLowerCase(),
    };

    if (!input.title) {
      setValidationError({
        field: "service-title",
        message: "Enter a service title.",
      });
      return;
    }

    if (!input.slug.trim()) {
      setValidationError({
        field: "service-slug",
        message: "Enter a URL slug.",
      });
      return;
    }

    if (!isValidServiceSlug(input.slug)) {
      setValidationError({
        field: "service-slug",
        message:
          "Use lowercase letters and numbers separated by single hyphens.",
      });
      return;
    }

    if (
      services.some(
        (item) => item.slug === input.slug && item.id !== editingService,
      )
    ) {
      setValidationError({
        field: "service-slug",
        message: "This URL slug is already in use. Choose another slug.",
      });
      return;
    }

    const previousImage = editingService
      ? (services.find((item) => item.id === editingService)?.image ?? "")
      : "";

    setSaving(true);

    try {
      const saved = editingService
        ? await updateServiceAction(editingService, input)
        : await createServiceAction(input);

      const remainingServices = editingService
        ? services.map((item) => (item.id === saved.id ? saved : item))
        : [...services, saved];

      setServices(remainingServices);
      setServiceForm(emptyService());
      setEditingService(null);
      setStatusMessage(
        editingService
          ? "Service updated successfully."
          : "Service created successfully.",
      );

      // Delete the previous image only after the database update succeeds.
      if (previousImage && previousImage !== saved.image) {
        const unusedImages = getUnusedImageUrls(
          [previousImage],
          remainingServices,
          gallery,
        );

        try {
          await deleteStorageImages(client, unusedImages);
        } catch {
          setError(
            "Service saved, but the previous image could not be removed. Review unused images in the storage preview.",
          );
        }
      }
    } catch {
      setError("Unable to save the service. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function submitGallery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatusMessage("");
    setValidationError(null);

    const input = {
      ...galleryForm,
      title: galleryForm.title.trim(),
    };

    if (!input.title) {
      setValidationError({
        field: "gallery-title",
        message: "Enter a gallery title.",
      });
      return;
    }

    if (
      !input.serviceId ||
      !services.some((item) => item.id === input.serviceId)
    ) {
      setValidationError({
        field: "gallery-service",
        message: "Choose an available service.",
      });
      return;
    }

    const previousImage = editingGallery
      ? (gallery.find((item) => item.id === editingGallery)?.image ?? "")
      : "";

    setSaving(true);

    try {
      const saved = editingGallery
        ? await updateGalleryItemAction(editingGallery, input)
        : await createGalleryItemAction(input);

      const remainingGallery = editingGallery
        ? gallery.map((item) => (item.id === saved.id ? saved : item))
        : [...gallery, saved];

      setGallery(remainingGallery);
      setGalleryForm(emptyGallery(services[0]?.id));
      setEditingGallery(null);
      setStatusMessage(
        editingGallery
          ? "Gallery item updated successfully."
          : "Gallery item created successfully.",
      );

      // Delete the previous image only after the database update succeeds.
      if (previousImage && previousImage !== saved.image) {
        const unusedImages = getUnusedImageUrls(
          [previousImage],
          services,
          remainingGallery,
        );

        try {
          await deleteStorageImages(client, unusedImages);
        } catch {
          setError(
            "Gallery item saved, but the previous image could not be removed. Review unused images in the storage preview.",
          );
        }
      }
    } catch {
      setError("Unable to save the gallery item. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function removeService(id: string) {
    const serviceToDelete = services.find((item) => item.id === id);

    if (!serviceToDelete) return;

    const linkedGallery = gallery.filter((item) => item.serviceId === id);

    const linkedCount = linkedGallery.length;

    if (
      !window.confirm(
        linkedCount
          ? `Delete this service and its ${linkedCount} linked gallery item${linkedCount === 1 ? "" : "s"}?`
          : "Delete this service?",
      )
    ) {
      return;
    }

    setSaving(true);
    setError("");
    setStatusMessage("");

    try {
      // Capture images before deleting because the database uses ON DELETE CASCADE.
      const imageCandidates = [
        serviceToDelete.image,
        ...linkedGallery.map((item) => item.image),
      ];

      // Delete database records first.
      await deleteServiceAction(id);

      const remainingServices = services.filter((item) => item.id !== id);

      const remainingGallery = gallery.filter((item) => item.serviceId !== id);

      setServices(remainingServices);
      setGallery(remainingGallery);
      setStatusMessage("Service deleted successfully.");

      // Remove only images that are no longer referenced.
      const unusedImages = getUnusedImageUrls(
        imageCandidates,
        remainingServices,
        remainingGallery,
      );

      try {
        await deleteStorageImages(client, unusedImages);
      } catch {
        setError(
          "Service deleted, but some unused images could not be removed. Review the storage preview.",
        );
      }
    } catch {
      setError("Unable to delete the service. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function removeGallery(id: string) {
    if (!window.confirm("Delete this gallery item?")) return;

    const itemToDelete = gallery.find((item) => item.id === id);

    if (!itemToDelete) return;

    setSaving(true);
    setError("");
    setStatusMessage("");

    try {
      // Delete the database record first.
      await deleteGalleryItemAction(id);

      const remainingGallery = gallery.filter((item) => item.id !== id);

      setGallery(remainingGallery);
      setStatusMessage("Gallery item deleted successfully.");

      // Delete the image only if no other record uses it.
      const unusedImages = getUnusedImageUrls(
        [itemToDelete.image],
        services,
        remainingGallery,
      );

      try {
        await deleteStorageImages(client, unusedImages);
      } catch {
        setError(
          "Gallery item deleted, but its unused image could not be removed. Review the storage preview.",
        );
      }
    } catch {
      setError("Unable to delete the gallery item. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handlePreviewImages() {
    setPreviewingImages(true);
    setError("");
    setStatusMessage("");
    setOrphanedImages([]);
    setSelectedImagePaths([]);

    try {
      const [
        latestServices,
        latestGallery,
        latestBlogPosts,
        latestHomepageHeroSlides,
      ] =
        await Promise.all([
          getServices(client),
          getGallery(client),
          getAdminBlogPosts(client),
          getHomepageHeroSlides(client),
        ]);

      const referencedImageUrls = [
        ...latestServices.map((item) => item.image),
        ...latestGallery.map((item) => item.image),
        ...getBlogImageUrls(latestBlogPosts),
        ...latestHomepageHeroSlides.map((item) => item.imageUrl),
      ];

      const images = await findOrphanedStorageImages(
        client,
        referencedImageUrls,
        24,
      );

      setOrphanedImages(images);

      setStatusMessage(
        images.length > 0
          ? `Preview complete! Found ${images.length} unused image(s). Review and select the images you want to delete.`
          : "Preview complete! No orphaned images found.",
      );
    } catch {
      setError("Unable to scan unused images. Please try again.");
    } finally {
      setPreviewingImages(false);
    }
  }

  async function handleDeleteSelectedImages() {
    if (!selectedImagePaths.length) {
      setError("Select at least one unused image before deleting.");
      return;
    }

    const confirmed = window.confirm(
      `Delete ${selectedImagePaths.length} selected image(s)?\n\n` +
        "The database will be checked again before deletion. " +
        "Images currently referenced by Services, Gallery, Blog, or the Homepage Hero Carousel will be preserved.",
    );

    if (!confirmed) return;

    setDeletingImages(true);
    setError("");
    setStatusMessage("");

    try {
      const [
        latestServices,
        latestGallery,
        latestBlogPosts,
        latestHomepageHeroSlides,
      ] =
        await Promise.all([
          getServices(client),
          getGallery(client),
          getAdminBlogPosts(client),
          getHomepageHeroSlides(client),
        ]);

      const referencedImageUrls = [
        ...latestServices.map((item) => item.image),
        ...latestGallery.map((item) => item.image),
        ...getBlogImageUrls(latestBlogPosts),
        ...latestHomepageHeroSlides.map((item) => item.imageUrl),
      ];

      // Recheck eligibility immediately before deletion.
      const currentlyOrphaned = await findOrphanedStorageImages(
        client,
        referencedImageUrls,
        24,
      );

      const referencedPaths = new Set(
        referencedImageUrls
          .map((url) => getStoragePath(url))
          .filter((path): path is string => Boolean(path)),
      );

      const safeToDelete = selectedImagePaths.filter(
        (path) =>
          currentlyOrphaned.some((image) => image.path === path) &&
          !referencedPaths.has(path),
      );

      const deletedCount = await deleteOrphanedStorageImages(
        client,
        safeToDelete,
      );

      const skippedCount = selectedImagePaths.length - safeToDelete.length;
      const failedCount = safeToDelete.length - deletedCount;

      // Scan again so the preview reflects the actual Storage state.
      const remainingImages = await findOrphanedStorageImages(
        client,
        referencedImageUrls,
        24,
      );

      setOrphanedImages(remainingImages);
      setSelectedImagePaths([]);

      setStatusMessage(
        [
          deletedCount > 0
            ? `${deletedCount} image(s) deleted successfully.`
            : "No selected images were deleted.",
          skippedCount > 0
            ? `${skippedCount} selected image(s) were skipped because they are no longer eligible.`
            : "",
          failedCount > 0
            ? `${failedCount} eligible image(s) could not be deleted. Review the updated preview.`
            : "",
        ]
          .filter(Boolean)
          .join(" "),
      );
    } catch {
      setError("Unable to delete the selected images. Please try again.");
    } finally {
      setDeletingImages(false);
    }
  }

  async function logout() {
    setError("");

    try {
      const { error: signOutError } = await client.auth.signOut();
      if (signOutError) {
        setError("Unable to sign out. Please try again.");
        return;
      }

      const { data, error: sessionError } = await client.auth.getSession();
      if (sessionError || data.session) {
        setError("Your session could not be cleared. Please try again.");
        return;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }

  const sections: Section[] = [
    "dashboard",
    "homepage-hero",
    "services",
    "gallery",
    "albums",
    "films",
    "blog",
    "about",
    "bookings",
    "storage"
  ];
  if (loading)
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-screen items-center justify-center bg-[#f5f2ed]"
      >
        <p className="text-black/60">Loading CMS data...</p>
      </main>
    );

  return (
    <div className="min-h-screen pt-22 bg-[#f5f2ed] text-[#171513]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-shrink-0 bg-[#171513] text-white md:flex md:flex-col">
          <div className="border-b border-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-white/70">
              Admin Panel
            </p>
            <h1 className="mt-2">
              <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              className="mx-auto h-8 w-auto object-contain sm:h-10"
            />
            </h1>
          </div>
          <nav
            aria-label="Admin sections"
            className="flex flex-1 flex-col gap-1 p-4"
          >
            {sections.map((item) => (
              <NavButton
                key={item}
                active={section === item}
                onClick={() => setSection(item)}
                dark
              >
                {sectionLabels[item]}
              </NavButton>
            ))}
          </nav>
          <div className="border-t border-white/10 p-5 text-xs text-white/65">
            {businessInfo.address.neighborhood}, {businessInfo.address.locality}
          </div>
        </aside>
        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          <div className="border-b border-black/10 bg-white px-5 py-4 md:hidden">
            <h1 className="text-sm font-semibold">FotoIndia Admin</h1>
            <nav
              aria-label="Admin sections"
              className="mt-3 flex flex-wrap gap-2"
            >
              {sections.map((item) => (
                <NavButton
                  key={item}
                  active={section === item}
                  onClick={() => setSection(item)}
                >
                  {sectionLabels[item]}
                </NavButton>
              ))}
            </nav>
          </div>
          <div className="mx-auto max-w-7xl p-5 sm:p-8 lg:p-10">
            <div className="mb-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={handlePreviewImages}
                disabled={previewingImages || deletingImages || saving}
                className="min-h-11 rounded-full border border-[var(--control-border)] bg-white px-4 py-2 text-sm disabled:cursor-wait disabled:border-neutral-500 disabled:bg-neutral-200 disabled:text-neutral-700"
              >
                {previewingImages
                  ? "Scanning Storage..."
                  : "Preview Unused Images"}
              </button>

              <button
                type="button"
                onClick={logout}
                className="min-h-11 rounded-full border border-[var(--control-border)] px-4 py-2 text-sm"
              >
                Log out
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {statusMessage && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
              >
                {statusMessage}
              </div>
            )}

            {orphanedImages.length > 0 && (
              <section className="mb-8 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Orphaned Images Preview
                    </h2>

                    <p className="mt-1 text-sm text-black/60">
                      {orphanedImages.length} unused image(s) found. Review the
                      details before deleting.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOrphanedImages([]);
                      setSelectedImagePaths([]);
                      setStatusMessage("Preview closed.");
                    }}
                    disabled={deletingImages}
                    aria-label="Close image preview"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--control-border)] text-[#62452e] transition-colors hover:bg-[#f5f0ea] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <X size={19} aria-hidden="true" />
                  </button>
                </div>

                {/* Select All */}
                <label className="mt-6 flex items-center gap-3 border-b border-black/10 pb-4 text-sm font-medium">
                  <input
                    type="checkbox"
                    name="selectAllImages"
                    checked={
                      selectedImagePaths.length === orphanedImages.length &&
                      orphanedImages.length > 0
                    }
                    onChange={(event) =>
                      setSelectedImagePaths(
                        event.target.checked
                          ? orphanedImages.map((image) => image.path)
                          : [],
                      )
                    }
                  />
                  Select All ({orphanedImages.length})
                </label>

                {/* Image preview list */}
                <div className="mt-4 max-h-[600px] space-y-3 overflow-y-auto">
                  {orphanedImages.map((image) => (
                    <label
                      key={image.path}
                      className="flex cursor-pointer flex-col gap-3 rounded-xl border border-black/5 bg-[#faf9f7] p-3 transition hover:border-black/20 sm:flex-row sm:items-center"
                    >
                      <input
                        type="checkbox"
                        name="orphanedImagePaths"
                        value={image.path}
                        aria-label={`Select ${image.name} for deletion`}
                        checked={selectedImagePaths.includes(image.path)}
                        onChange={(event) =>
                          setSelectedImagePaths((current) =>
                            event.target.checked
                              ? [...current, image.path]
                              : current.filter((path) => path !== image.path),
                          )
                        }
                        className="shrink-0"
                      />

                      {/* Thumbnail */}
                      <div className="h-24 w-full shrink-0 overflow-hidden rounded-lg bg-[#e7e0d6] sm:w-32">
                        {/* eslint-disable-next-line @next/next/no-img-element -- Admin previews support arbitrary Storage URLs without optimizer configuration. */}
                        <img
                          src={image.url}
                          alt={image.name}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      {/* Image information */}
                      <div className="min-w-0 flex-1">
                        <p className="break-all text-sm font-semibold">
                          {image.name}
                        </p>

                        <p className="mt-1 text-xs text-black/60">
                          Folder: {image.folder}
                        </p>

                        <p className="mt-1 text-xs text-black/60">
                          Uploaded: {new Date(image.createdAt).toLocaleString()}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-black/60">
                          <span>Size: {formatFileSize(image.size)}</span>

                          <span>Type: {image.contentType || "Unknown"}</span>
                        </div>

                        <p className="mt-2 break-all text-[11px] text-black/60">
                          {image.path}
                        </p>
                      </div>

                      <span className="shrink-0 self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 sm:self-center">
                        Unused
                      </span>
                    </label>
                  ))}
                </div>

                {/* Selection and deletion */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-black/60">
                    {selectedImagePaths.length} of {orphanedImages.length}{" "}
                    selected
                  </p>

                  <button
                    type="button"
                    aria-label={`Delete ${selectedImagePaths.length} selected unused images`}
                    onClick={handleDeleteSelectedImages}
                    disabled={!selectedImagePaths.length || deletingImages}
                    className="rounded-full bg-red-600 px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:border disabled:border-red-800 disabled:bg-red-100 disabled:text-red-800"
                  >
                    {deletingImages
                      ? "Deleting Images..."
                      : `Delete Selected (${selectedImagePaths.length})`}
                  </button>
                </div>
              </section>
            )}

            {section === "dashboard" && (
              <Dashboard
                services={services}
                gallery={gallery}
                bookings={bookings}
                setSection={setSection}
              />
            )}
            {section === "services" && (
              <Services
                services={services}
                form={serviceForm}
                setForm={setServiceForm}
                editing={editingService}
                saving={saving}
                onSubmit={submitService}
                validationError={validationError}
                onClearValidationError={clearValidationError}
                onEdit={(item) => {
                  setError("");
                  setStatusMessage("");
                  setValidationError(null);
                  setServiceForm(item);
                  setEditingService(item.id);
                }}
                onDelete={removeService}
              />
            )}
            {section === "gallery" && (
              <Gallery
                gallery={gallery}
                services={services}
                form={galleryForm}
                setForm={setGalleryForm}
                editing={editingGallery}
                saving={saving}
                onSubmit={submitGallery}
                validationError={validationError}
                onClearValidationError={clearValidationError}
                onEdit={(item) => {
                  setError("");
                  setStatusMessage("");
                  setValidationError(null);
                  setGalleryForm(item);
                  setEditingGallery(item.id);
                }}
                onDelete={removeGallery}
              />
            )}
            {section === "homepage-hero" && <HomepageHeroManager />}
            {section === "bookings" && (
              <Bookings
                bookings={bookings}
                onBookingUpdated={(updatedBooking) => {
                  setBookings((current) =>
                    current.map((booking) =>
                      booking.id === updatedBooking.id
                        ? updatedBooking
                        : booking,
                    ),
                  );
                }}
              />
            )}

            {section === "albums" && <AlbumsManager />}

            {section === "films" && <FilmsManager />}

            {section === "blog" && <BlogManager />}

            {section === "about" && (
              <div className="space-y-12">
                <AboutPageMediaManager />

                <div className="border-t border-[#e7ddd3] pt-10">
                  <AboutTeamManager />
                </div>

                <div className="border-t border-[#e7ddd3] pt-10">
                  <AboutTeamImageSelector />
                </div>
              </div>
            )}

            {section === "storage" && <StorageManager />}
          </div>
        </main>
      </div>
    </div>
  );
}

function Dashboard({
  services,
  gallery,
  bookings,
  setSection,
}: {
  services: Service[];
  gallery: GalleryItem[];
  bookings: BookingInquiry[];
  setSection: (section: Section) => void;
}) {
  const stats: Array<[string, number]> = [
    ["Services", services.length],
    ["Gallery Items", gallery.length],
    ["Total Enquiries", bookings.length],
    ["New Enquiries", bookings.filter((item) => item.status === "New").length],
    ["Featured Services", services.filter((item) => item.featured).length],
    ["Featured Work", gallery.filter((item) => item.featured).length],
  ];
  return (
    <>
      <Heading
        eyebrow="Overview"
        title="Welcome back."
        description="Manage the content displayed across the FotoIndia photography website."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-black/10 bg-white p-6"
          >
            <p className="text-sm text-black/60">{label}</p>
            <p className="mt-3 text-4xl font-serif">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setSection("homepage-hero")}
          className="rounded-full bg-black px-5 py-3 text-sm text-white"
        >
          Manage Homepage Hero Carousel
        </button>
        <button
          type="button"
          onClick={() => setSection("services")}
          className="rounded-full bg-black px-5 py-3 text-sm text-white"
        >
          Manage Services
        </button>
        <button
          type="button"
          onClick={() => setSection("gallery")}
          className="rounded-full border border-[var(--control-border)] px-5 py-3 text-sm"
        >
          Manage Gallery
        </button>

        <button
          type="button"
          onClick={() => setSection("bookings")}
          className="rounded-full border border-[var(--control-border)] px-5 py-3 text-sm"
        >
          Manage Bookings
        </button>
      </div>
    </>
  );
}

function Services({
  services,
  form,
  setForm,
  editing,
  saving,
  onSubmit,
  validationError,
  onClearValidationError,
  onEdit,
  onDelete,
}: {
  services: Service[];
  form: ServiceInput;
  setForm: React.Dispatch<React.SetStateAction<ServiceInput>>;
  editing: string | null;
  saving: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  validationError: ValidationError | null;
  onClearValidationError: (field: ValidationError["field"]) => void;
  onEdit: (item: Service) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <FormShell
      title="Services"
      description="Manage the photography services displayed on the FotoIndia website."
    >
      <form noValidate onSubmit={onSubmit} className="grid gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            id="service-title"
            name="title"
            label="Service Title"
            required
            error={
              validationError?.field === "service-title"
                ? validationError.message
                : undefined
            }
            value={form.title}
            onChange={(value) => {
              onClearValidationError("service-title");
              onClearValidationError("service-slug");
              setForm({ ...form, title: value });
            }}
          />
          <Field
            id="service-slug"
            name="slug"
            label="URL Slug"
            required
            error={
              validationError?.field === "service-slug"
                ? validationError.message
                : undefined
            }
            value={form.slug}
            onChange={(value) => {
              onClearValidationError("service-slug");
              setForm({
                ...form,
                slug: value.toLowerCase(),
              });
            }}
          />
        </div>
        <Field
          id="service-description"
          name="description"
          label="Description"
          value={form.description}
          onChange={(value) => setForm({ ...form, description: value })}
          area
        />
        <div className="grid gap-5 md:grid-cols-2">
          <ImageUpload
            value={form.image}
            alt={form.alt}
            onChange={(url) =>
              setForm((current) => ({ ...current, image: url }))
            }
            folder="services"
          />

          <Field
            id="service-alt"
            name="alt"
            label="Alternative Text"
            value={form.alt}
            onChange={(value) => setForm({ ...form, alt: value })}
          />
        </div>
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            name="featured"
            value="true"
            checked={form.featured}
            onChange={(event) =>
              setForm({ ...form, featured: event.target.checked })
            }
          />
          Show this service as featured
        </label>
        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="w-fit rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white disabled:cursor-wait disabled:bg-neutral-600"
        >
          {saving ? "Saving..." : editing ? "Update Service" : "Add Service"}
        </button>
      </form>
      <div className="mt-10 space-y-3">
        {services.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-[#faf9f7] p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="break-words font-semibold">{item.title}</h3>
              <p className="mt-1 break-all text-sm text-black/60">
                /{item.slug}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={`Edit service ${item.title}`}
                onClick={() => onEdit(item)}
                className="rounded-full border border-[var(--control-border)] px-4 py-2 text-sm"
              >
                Edit
              </button>
              <button
                type="button"
                aria-label={`Delete service ${item.title}`}
                onClick={() => onDelete(item.id)}
                className="rounded-full border border-red-700 px-4 py-2 text-sm text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {!services.length && <Empty text="No services added yet." />}
      </div>
    </FormShell>
  );
}

function Gallery({
  gallery,
  services,
  form,
  setForm,
  editing,
  saving,
  onSubmit,
  validationError,
  onClearValidationError,
  onEdit,
  onDelete,
}: {
  gallery: GalleryItem[];
  services: Service[];
  form: GalleryItemInput;
  setForm: React.Dispatch<React.SetStateAction<GalleryItemInput>>;
  editing: string | null;
  saving: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  validationError: ValidationError | null;
  onClearValidationError: (field: ValidationError["field"]) => void;
  onEdit: (item: GalleryItem) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <FormShell
      title="Gallery"
      description="Add photography work and connect each gallery item to the correct service."
    >
      {services.length ? (
        <form noValidate onSubmit={onSubmit} className="grid gap-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              id="gallery-title"
              name="title"
              label="Gallery Title"
              required
              error={
                validationError?.field === "gallery-title"
                  ? validationError.message
                  : undefined
              }
              value={form.title}
              onChange={(value) => {
                onClearValidationError("gallery-title");
                setForm({ ...form, title: value });
              }}
            />
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="gallery-category">Category</label>
              <select
                id="gallery-category"
                name="category"
                value={form.category}
                onChange={(event) =>
                  setForm({ ...form, category: event.target.value })
                }
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="gallery-service">
              Service <span className="font-normal">(required)</span>
            </label>
            <select
              id="gallery-service"
              name="serviceId"
              required
              aria-invalid={validationError?.field === "gallery-service"}
              aria-describedby={
                validationError?.field === "gallery-service"
                  ? "gallery-service-error"
                  : undefined
              }
              value={form.serviceId}
              onChange={(event) => {
                onClearValidationError("gallery-service");
                setForm({ ...form, serviceId: event.target.value });
              }}
              className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
            >
              <option value="">Select Service</option>
              {services.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            {validationError?.field === "gallery-service" && (
              <p
                id="gallery-service-error"
                role="alert"
                className="font-normal text-red-700"
              >
                {validationError.message}
              </p>
            )}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <ImageUpload
              value={form.image}
              alt={form.alt}
              onChange={(url) =>
                setForm((current) => ({ ...current, image: url }))
              }
              folder="gallery"
            />

            <Field
              id="gallery-alt"
              name="alt"
              label="Alternative Text"
              value={form.alt}
              onChange={(value) => setForm({ ...form, alt: value })}
            />
          </div>
          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input
              type="checkbox"
              name="featured"
              value="true"
              checked={form.featured}
              onChange={(event) =>
                setForm({ ...form, featured: event.target.checked })
              }
            />
            Show in featured portfolio
          </label>
          <button
            type="submit"
            disabled={saving}
            aria-busy={saving}
            className="w-fit rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white disabled:cursor-wait disabled:bg-neutral-600"
          >
            {saving
              ? "Saving..."
              : editing
                ? "Update Gallery Item"
                : "Add Gallery Item"}
          </button>
        </form>
      ) : (
        <Empty text="Create a service before adding gallery items." />
      )}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {gallery.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-black/10 bg-[#faf9f7]"
          >
            <div className="flex aspect-[4/3] items-center justify-center bg-[#e7e0d6] text-sm text-black/60">
              {item.image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element -- Keep CMS previews compatible with arbitrary stored URLs. */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-contain"
                  />
                </>
              ) : (
                "Image will be added later"
              )}
            </div>
            <div className="p-5">
              <h3 className="break-words font-semibold">{item.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-black/60">
                {item.category}
              </p>
              <p className="mt-3 text-sm">
                {services.find((service) => service.id === item.serviceId)
                  ?.title || "Service not found"}
              </p>
              <p className="mt-2 break-words text-xs text-black/60">
                ALT: {item.alt || "Not provided"}
              </p>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  aria-label={`Edit gallery item ${item.title}`}
                  onClick={() => onEdit(item)}
                  className="flex-1 rounded-full border border-[var(--control-border)] py-2 text-sm"
                >
                  Edit
                </button>
                <button
                  type="button"
                  aria-label={`Delete gallery item ${item.title}`}
                  onClick={() => onDelete(item.id)}
                  className="flex-1 rounded-full border border-red-700 py-2 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
        {!gallery.length && <Empty text="No gallery items added yet." />}
      </div>
    </FormShell>
  );
}

function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.25em] text-black/60">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-4xl font-serif sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-black/60">{description}</p>
    </>
  );
}
function FormShell({
  children,
  title,
  description,
}: {
  children: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <>
      <Heading
        eyebrow="Content Management"
        title={title}
        description={description}
      />
      <section className="mt-10 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
        {children}
      </section>
    </>
  );
}
function Field({
  id,
  name,
  label,
  value,
  onChange,
  area = false,
  required = false,
  error,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  area?: boolean;
  required?: boolean;
  error?: string;
}) {
  const className =
    "w-full rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal focus-visible:border-black";
  return (
    <div className="grid gap-2 text-sm font-medium">
      <label htmlFor={id}>
        {label} {required && <span className="font-normal">(required)</span>}
      </label>
      {area ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={className}
        />
      ) : (
        <input
          id={id}
          name={name}
          type="text"
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={className}
        />
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="font-normal text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
function NavButton({
  active,
  onClick,
  children,
  dark = false,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm transition ${active ? (dark ? "bg-white text-black" : "border border-[#171513] bg-[#171513] text-white") : dark ? "text-white/60 hover:bg-white/10 hover:text-white" : "border border-[var(--control-border)] bg-white"}`}
    >
      {children}
    </button>
  );
}
function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-black/15 bg-white p-8 text-center text-sm text-black/60">
      {text}
    </div>
  );
}

function getUnusedImageUrls(
  candidates: string[],
  remainingServices: Service[],
  remainingGallery: GalleryItem[],
): string[] {
  const usedImages = new Set([
    ...remainingServices.map((item) => item.image),
    ...remainingGallery.map((item) => item.image),
  ]);

  return [...new Set(candidates)].filter((url) => url && !usedImages.has(url));
}

function getBlogImageUrls(posts: BlogPost[]): string[] {
  const urls: string[] = [];

  function collectImages(value: unknown) {
    if (Array.isArray(value)) {
      value.forEach(collectImages);
      return;
    }

    if (!value || typeof value !== "object") return;

    const record = value as Record<string, unknown>;

    if (typeof record.src === "string") {
      urls.push(record.src);
    }

    Object.values(record).forEach(collectImages);
  }

  for (const post of posts) {
    if (post.cover_image) {
      urls.push(post.cover_image);
    }

    collectImages(post.content);
  }

  return [...new Set(urls.filter(Boolean))];
}

function formatFileSize(bytes: number | null): string {
  if (bytes === null || bytes === undefined) {
    return "Unknown";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
