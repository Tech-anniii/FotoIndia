"use server";

import type { GalleryItemInput, ServiceInput } from "@/lib/cms-types";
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
