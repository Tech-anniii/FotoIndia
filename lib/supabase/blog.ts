
import type { SupabaseClient } from "@supabase/supabase-js";
import type { BlogPost, BlogPostInput } from "@/lib/cms-types";

const publicListColumns = `
  id, title, slug, excerpt, cover_image, cover_image_path, cover_alt,
  category, tags, author, status, is_featured, published_at,
  seo_title, seo_description, created_at, updated_at
`;

function mapBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    slug: String(row.slug ?? ""),
    excerpt: String(row.excerpt ?? ""),
    content: (row.content ?? {
      type: "doc",
      content: [],
    }) as Record<string, unknown>,

    cover_image: String(row.cover_image ?? ""),
    cover_image_path: String(row.cover_image_path ?? ""),
    cover_alt: String(row.cover_alt ?? ""),

    category: String(row.category ?? "Photography"),
    tags: Array.isArray(row.tags) ? row.tags as string[] : [],

    author: String(row.author ?? "FotoIndia"),
    status: row.status === "published" ? "published" : "draft",
    is_featured: Boolean(row.is_featured),

    published_at: row.published_at
      ? String(row.published_at)
      : null,

    seo_title: String(row.seo_title ?? ""),
    seo_description: String(row.seo_description ?? ""),

    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

function toBlogPostPayload(input: BlogPostInput) {
  return {
    title: input.title.trim(),
    slug: input.slug.trim(),
    excerpt: input.excerpt?.trim() ?? "",
    content: input.content,

    cover_image: input.cover_image ?? "",
    cover_image_path: input.cover_image_path ?? "",
    cover_alt: input.cover_alt?.trim() ?? "",

    category: input.category?.trim() || "Photography",
    tags: input.tags ?? [],

    author: input.author?.trim() || "FotoIndia",
    status: input.status,
    is_featured: input.is_featured ?? false,

    published_at:
      input.status === "published"
        ? input.published_at ?? new Date().toISOString()
        : null,

    seo_title: input.seo_title?.trim() ?? "",
    seo_description: input.seo_description?.trim() ?? "",
  };
}

/** Public: fetch published posts. */
export async function getPublishedBlogPosts(
  client: SupabaseClient,
  limit?: number,
): Promise<BlogPost[]> {
  let query = client
    .from("blog_posts")
    .select(publicListColumns)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false });

  if (typeof limit === "number") {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data ?? []).map((row) =>
    mapBlogPost(row as Record<string, unknown>),
  );
}

/** Public: fetch one published post by slug. */
export async function getPublishedBlogPostBySlug(
  client: SupabaseClient,
  slug: string,
): Promise<BlogPost | null> {
  const { data, error } = await client
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .maybeSingle();

  if (error) throw error;

  return data
    ? mapBlogPost(data as Record<string, unknown>)
    : null;
}

/** Admin: fetch all posts, including drafts. */
export async function getAdminBlogPosts(
  client: SupabaseClient,
): Promise<BlogPost[]> {
  const { data, error } = await client
    .from("blog_posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) =>
    mapBlogPost(row as Record<string, unknown>),
  );
}

/** Admin: fetch a post by its ID. */
export async function getBlogPostById(
  client: SupabaseClient,
  id: string,
): Promise<BlogPost | null> {
  const { data, error } = await client
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data
    ? mapBlogPost(data as Record<string, unknown>)
    : null;
}

/** Admin: create a post. */
export async function createBlogPost(
  client: SupabaseClient,
  input: BlogPostInput,
): Promise<BlogPost> {
  const { data, error } = await client
    .from("blog_posts")
    .insert(toBlogPostPayload(input))
    .select("*")
    .single();

  if (error) throw error;

  return mapBlogPost(data as Record<string, unknown>);
}

/** Admin: update a post. */
export async function updateBlogPost(
  client: SupabaseClient,
  id: string,
  input: BlogPostInput,
): Promise<BlogPost> {
  const { data, error } = await client
    .from("blog_posts")
    .update(toBlogPostPayload(input))
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return mapBlogPost(data as Record<string, unknown>);
}

/** Admin: delete a post. */
export async function deleteBlogPost(
  client: SupabaseClient,
  id: string,
): Promise<void> {
  const { error } = await client
    .from("blog_posts")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
