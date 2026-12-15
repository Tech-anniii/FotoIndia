
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import ImageUpload from "@/components/admin/ImageUpload";
import BlogEditor from "@/components/admin/BlogEditor";
import {
  createBlogPost,
  deleteBlogPost,
  getAdminBlogPosts,
  updateBlogPost,
} from "@/lib/supabase/blog";
import type { BlogPost, BlogPostInput } from "@/lib/cms-types";

const EMPTY_CONTENT: Record<string, unknown> = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

const EMPTY_FORM: BlogPostInput = {
  title: "",
  slug: "",
  excerpt: "",
  content: EMPTY_CONTENT,
  cover_image: "",
  cover_image_path: "",
  cover_alt: "",
  category: "Photography",
  tags: [],
  author: "FotoIndia",
  status: "draft",
  is_featured: false,
  published_at: null,
  seo_title: "",
  seo_description: "",
};

const inputClass =
  "w-full rounded-xl border border-[#ded3c6] bg-white px-4 py-3 text-sm text-[#382b23] outline-none transition focus:border-[#80634d]";

const labelClass =
  "mb-2 block text-sm font-medium text-[#382b23]";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function BlogManager() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState<BlogPostInput>(EMPTY_FORM);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const client = createClient();

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminBlogPosts(client);
      setPosts(data);
    } catch (err) {
      console.error("Failed to load blog posts:", err);
      setError("Unable to load blog posts. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  function updateField<K extends keyof BlogPostInput>(
    field: K,
    value: BlogPostInput[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function resetForm() {
    setForm({
      ...EMPTY_FORM,
      content: EMPTY_CONTENT,
    });
    setEditingPost(null);
    setTagInput("");
    setError("");
    setSuccess("");
  }

  function startEditing(post: BlogPost) {
    setEditingPost(post);

    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      cover_image: post.cover_image,
      cover_image_path: post.cover_image_path,
      cover_alt: post.cover_alt,
      category: post.category,
      tags: post.tags,
      author: post.author,
      status: post.status,
      is_featured: post.is_featured,
      published_at: post.published_at,
      seo_title: post.seo_title,
      seo_description: post.seo_description,
    });

    setTagInput(post.tags.join(", "));
    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const title = form.title.trim();
    const slug = createSlug(form.slug);

    if (!title) {
      setError("Please enter a blog title.");
      return;
    }

    if (!slug) {
      setError("Please enter a valid URL slug.");
      return;
    }

    if (!form.cover_image) {
      setError("Please upload a cover image.");
      return;
    }

    const words = tagInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const payload: BlogPostInput = {
      ...form,
      title,
      slug,
      tags: [...new Set(words)],
      published_at:
        form.status === "published"
          ? editingPost?.published_at ?? null
          : null,
    };

    try {
      setSaving(true);

      if (editingPost) {
        await updateBlogPost(client, editingPost.id, payload);
        setSuccess("Blog post updated successfully.");
      } else {
        await createBlogPost(client, payload);
        setSuccess("Blog post created successfully.");
      }

      resetForm();
      await loadPosts();
    } catch (err) {
      console.error("Failed to save blog post:", err);

      const message =
        err instanceof Error ? err.message : "Unknown error";

      if (message.toLowerCase().includes("duplicate")) {
        setError("This URL slug already exists. Please choose another.");
      } else {
        setError(message || "Unable to save the blog post.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(post: BlogPost) {
    const confirmed = window.confirm(
      `Delete "${post.title}" permanently? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteBlogPost(client, post.id);

      if (editingPost?.id === post.id) {
        resetForm();
      }

      setSuccess("Blog post deleted successfully.");
      await loadPosts();
    } catch (err) {
      console.error("Failed to delete blog post:", err);
      setError("Unable to delete this blog post.");
    }
  }

  return (
    <section className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#967a62]">
            Content management
          </p>

          <h2 className="mt-2 font-serif text-3xl text-[#382b23]">
            Blog Studio
          </h2>

          <p className="mt-2 text-sm text-neutral-600">
            Create, edit and publish stories for FotoIndia.
          </p>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="rounded-full border border-[#80634d] px-5 py-3 text-sm font-medium text-[#382b23] transition hover:bg-[#382b23] hover:text-white"
        >
          + New article
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          {success}
        </div>
      )}

      {/* Editor form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-3xl border border-[#e3d9ce] bg-[#fffdf9] p-5 shadow-sm sm:p-8"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967a62]">
            {editingPost ? "Edit article" : "New article"}
          </p>

          <h3 className="mt-2 font-serif text-2xl text-[#382b23]">
            {editingPost ? editingPost.title : "Create a new story"}
          </h3>
        </div>

        {/* Basic information */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="blog-title">
              Article title *
            </label>

            <input
              id="blog-title"
              className={inputClass}
              value={form.title}
              onChange={(event) => {
                const title = event.target.value;

                setForm((current) => ({
                  ...current,
                  title,
                  slug: editingPost
                    ? current.slug
                    : createSlug(title),
                  seo_title: current.seo_title || title,
                }));
              }}
              placeholder="e.g. A Beautiful Wedding in Bangalore"
              required
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-slug">
              URL slug *
            </label>

            <input
              id="blog-slug"
              className={inputClass}
              value={form.slug}
              onChange={(event) =>
                updateField("slug", createSlug(event.target.value))
              }
              placeholder="beautiful-wedding-in-bangalore"
              required
            />

            <p className="mt-2 text-xs text-neutral-500">
              /blog/{form.slug || "your-article-slug"}
            </p>
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-category">
              Category
            </label>

            <select
              id="blog-category"
              className={inputClass}
              value={form.category}
              onChange={(event) =>
                updateField("category", event.target.value)
              }
            >
              {[
                "Photography",
                "Wedding",
                "Pre Wedding",
                "Couple Stories",
                "Maternity",
                "Baby Photography",
                "Engagement",
                "Events",
                "Photography Tips",
                "Behind the Scenes",
              ].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-author">
              Author
            </label>

            <input
              id="blog-author"
              className={inputClass}
              value={form.author}
              onChange={(event) =>
                updateField("author", event.target.value)
              }
              placeholder="FotoIndia"
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-tags">
              Tags
            </label>

            <input
              id="blog-tags"
              className={inputClass}
              value={tagInput}
              onChange={(event) => setTagInput(event.target.value)}
              placeholder="Wedding, Bangalore, Photography"
            />

            <p className="mt-2 text-xs text-neutral-500">
              Separate multiple tags with commas.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass} htmlFor="blog-excerpt">
              Short description
            </label>

            <textarea
              id="blog-excerpt"
              className={inputClass}
              rows={3}
              value={form.excerpt}
              onChange={(event) =>
                updateField("excerpt", event.target.value)
              }
              placeholder="Write a short introduction for the article..."
            />
          </div>
        </div>

        {/* Cover image */}
        <div className="space-y-3">
          <div>
            <h4 className="font-serif text-xl text-[#382b23]">
              Cover image
            </h4>

            <p className="mt-1 text-sm text-neutral-500">
              Choose the main image displayed on the blog listing and article page.
            </p>
          </div>

          <ImageUpload
            value={form.cover_image ?? ""}
            alt={form.cover_alt ?? ""}
            folder="blog"
            onChange={(url) => updateField("cover_image", url)}
          />

          {form.cover_image && (
            <div className="overflow-hidden rounded-2xl border border-[#ded3c6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.cover_image}
                alt={form.cover_alt || "Blog cover preview"}
                className="max-h-72 w-full object-cover"
              />
            </div>
          )}

          <label className={labelClass} htmlFor="blog-cover-alt">
            Cover image alt text
          </label>

          <input
            id="blog-cover-alt"
            className={inputClass}
            value={form.cover_alt}
            onChange={(event) =>
              updateField("cover_alt", event.target.value)
            }
            placeholder="Describe the cover image"
          />
        </div>

        {/* Article content */}
        <div className="space-y-3">
          <div>
            <h4 className="font-serif text-xl text-[#382b23]">
              Article content
            </h4>

            <p className="mt-1 text-sm text-neutral-500">
              Write and format your complete article below.
            </p>
          </div>

          <BlogEditor
            key={editingPost?.id ?? "new-blog-post"}
            value={form.content ?? EMPTY_CONTENT}
            onChange={(content) => updateField("content", content)}
          />
        </div>

        {/* SEO */}
        <div className="space-y-5 rounded-2xl border border-[#e3d9ce] bg-[#f8f3ed] p-5">
          <div>
            <h4 className="font-serif text-xl text-[#382b23]">
              Search engine optimization
            </h4>

            <p className="mt-1 text-sm text-neutral-500">
              Customize how this article appears in search results.
            </p>
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-seo-title">
              SEO title
            </label>

            <input
              id="blog-seo-title"
              className={inputClass}
              value={form.seo_title ?? ""}
              onChange={(event) =>
                updateField("seo_title", event.target.value)
              }
              placeholder="SEO-friendly article title"
              maxLength={70}
            />

            <p className="mt-1 text-xs text-neutral-500">
              {(form.seo_title ?? "").length}/70 characters
            </p>
          </div>

          <div>
            <label className={labelClass} htmlFor="blog-seo-description">
              SEO description
            </label>

            <textarea
              id="blog-seo-description"
              className={inputClass}
              rows={3}
              value={form.seo_description ?? ""}
              onChange={(event) =>
                updateField("seo_description", event.target.value)
              }
              placeholder="Describe this article for search engines..."
              maxLength={170}
            />

            <p className="mt-1 text-xs text-neutral-500">
              {(form.seo_description ?? "").length}/170 characters
            </p>
          </div>
        </div>

        {/* Publishing options */}
        <div className="space-y-5 border-t border-[#e3d9ce] pt-6">
          <h4 className="font-serif text-xl text-[#382b23]">
            Publishing settings
          </h4>

          <label className="flex items-center gap-3 text-sm text-[#382b23]">
            <input
              type="checkbox"
              checked={Boolean(form.is_featured)}
              onChange={(event) =>
                updateField("is_featured", event.target.checked)
              }
              className="h-4 w-4 accent-[#80634d]"
            />
            Feature this article on the blog homepage
          </label>

          <div>
            <label className={labelClass} htmlFor="blog-status">
              Publication status
            </label>

            <select
              id="blog-status"
              className={inputClass}
              value={form.status}
              onChange={(event) =>
                updateField(
                  "status",
                  event.target.value as "draft" | "published",
                )
              }
            >
              <option value="draft">Save as Draft</option>
              <option value="published">Publish Article</option>
            </select>

            <p className="mt-2 text-xs text-neutral-500">
              Drafts remain private. Published articles become publicly accessible.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 border-t border-[#e3d9ce] pt-6">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#382b23] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#604a39] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : editingPost
                ? "Update Article"
                : form.status === "published"
                  ? "Publish Article"
                  : "Save Draft"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={saving}
            className="rounded-full border border-[#d8cec2] px-7 py-3 text-sm font-medium text-[#382b23] transition hover:bg-[#f4eee7] disabled:opacity-50"
          >
            {editingPost ? "Cancel Editing" : "Reset"}
          </button>
        </div>
      </form>

      {/* Existing articles */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967a62]">
              Your content
            </p>

            <h3 className="mt-2 font-serif text-2xl text-[#382b23]">
              All Articles ({posts.length})
            </h3>
          </div>

          <button
            type="button"
            onClick={() => void loadPosts()}
            disabled={loading}
            className="text-sm font-medium text-[#80634d] hover:underline disabled:opacity-50"
          >
            Refresh list
          </button>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#e3d9ce] p-8 text-center text-sm text-neutral-500">
            Loading articles...
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#cbbbaa] bg-[#fffdf9] p-10 text-center">
            <h4 className="font-serif text-xl text-[#382b23]">
              No articles yet
            </h4>

            <p className="mt-2 text-sm text-neutral-500">
              Create your first FotoIndia blog article using the editor above.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="grid gap-4 rounded-2xl border border-[#e3d9ce] bg-[#fffdf9] p-4 sm:grid-cols-[150px_1fr] sm:items-center"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#eee5db]">
                  {post.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt={post.cover_alt || post.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                      No cover image
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        post.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {post.status === "published" ? "Published" : "Draft"}
                    </span>

                    {post.is_featured && (
                      <span className="rounded-full bg-[#eee5db] px-3 py-1 text-xs text-[#604a39]">
                        Featured
                      </span>
                    )}

                    <span className="text-xs text-neutral-500">
                      {post.category}
                    </span>
                  </div>

                  <h4 className="mt-3 truncate font-serif text-xl text-[#382b23]">
                    {post.title}
                  </h4>

                  <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                    {post.excerpt || "No description added."}
                  </p>

                  <p className="mt-2 text-xs text-neutral-500">
                    Updated{" "}
                    {post.updated_at
                      ? new Date(post.updated_at).toLocaleDateString()
                      : "recently"}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() => startEditing(post)}
                      className="text-sm font-medium text-[#80634d] hover:underline"
                    >
                      Edit article
                    </button>

                    {post.status === "published" && (
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="text-sm font-medium text-[#80634d] hover:underline"
                      >
                        View article
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleDelete(post)}
                      className="text-sm font-medium text-red-700 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
