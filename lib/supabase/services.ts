import type { SupabaseClient } from "@supabase/supabase-js";
import type { Service, ServiceInput } from "@/lib/cms-types";
import { assertValidServiceSlug, isValidServiceSlug } from "@/lib/service-slug";

export async function getServices(client: SupabaseClient): Promise<Service[]> {
  const { data, error } = await client
    .from("services")
    .select("id, title, slug, description, image, alt, featured")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Service[];
}

export async function getFeaturedServices(
  client: SupabaseClient,
  limit = 6
): Promise<Service[]> {
  const { data, error } = await client
    .from("services")
    .select("id, title, slug, description, image, alt, featured")
    .eq("featured", true)
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return (data ?? []) as Service[];
}

export async function getServiceBySlug(
  client: SupabaseClient,
  slug: string
): Promise<Service | null> {
  if (!isValidServiceSlug(slug)) return null;

  const { data, error } = await client
    .from("services")
    .select("id, title, slug, description, image, alt, featured")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return (data as Service | null) ?? null;
}

export async function createService(
  client: SupabaseClient,
  input: ServiceInput
): Promise<Service> {
  assertValidServiceSlug(input.slug);

  const { data, error } = await client
    .from("services")
    .insert(input)
    .select("id, title, slug, description, image, alt, featured")
    .single();

  if (error) throw error;
  return data as Service;
}

export async function updateService(
  client: SupabaseClient,
  id: string,
  input: ServiceInput
): Promise<Service> {
  assertValidServiceSlug(input.slug);

  const { data, error } = await client
    .from("services")
    .update(input)
    .eq("id", id)
    .select("id, title, slug, description, image, alt, featured")
    .single();

  if (error) throw error;
  return data as Service;
}

export async function deleteService(
  client: SupabaseClient,
  id: string
): Promise<void> {
  const { error } = await client.from("services").delete().eq("id", id);
  if (error) throw error;
}
