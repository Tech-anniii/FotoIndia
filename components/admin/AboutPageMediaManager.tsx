
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import ImageUpload from "@/components/admin/ImageUpload";
import {
  ABOUT_PAGE_MEDIA_KEYS,
  getAboutPageMedia,
  upsertAboutPageMedia,
  type AboutPageMedia,
  type AboutPageMediaKey,
} from "@/lib/supabase/about-page-media";

const MEDIA_LABELS: Record<AboutPageMediaKey, string> = {
  intro: "Introduction Section Image",
  hero_1: "Hero Carousel — Slide 1",
  hero_2: "Hero Carousel — Slide 2",
  hero_3: "Hero Carousel — Slide 3",
  hero_4: "Hero Carousel — Slide 4",
  hero_5: "Hero Carousel — Slide 5",
  team_image: "Team Section Image",
};

const EMPTY_MEDIA: Record<AboutPageMediaKey, AboutPageMedia> = {
  intro: { imageUrl: "", altText: "" },
  hero_1: { imageUrl: "", altText: "" },
  hero_2: { imageUrl: "", altText: "" },
  hero_3: { imageUrl: "", altText: "" },
  hero_4: { imageUrl: "", altText: "" },
  hero_5: { imageUrl: "", altText: "" },
  team_image: { imageUrl: "", altText: "" },
};

export default function AboutPageMediaManager() {
  const [media, setMedia] = useState(EMPTY_MEDIA);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] =
    useState<AboutPageMediaKey | null>(null);
  const [error, setError] = useState("");
  const [successKey, setSuccessKey] =
    useState<AboutPageMediaKey | null>(null);

  useEffect(() => {
    let active = true;

    async function loadMedia() {
      try {
        const supabase = createClient();
        const result = await getAboutPageMedia(supabase);

        if (active) {
          setMedia(result);
        }
      } catch {
        if (active) {
          setError("Unable to load About page images. Please refresh.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadMedia();

    return () => {
      active = false;
    };
  }, []);

  function updateMedia(
    key: AboutPageMediaKey,
    field: keyof AboutPageMedia,
    value: string,
  ) {
    setMedia((current) => ({
      ...current,
      [key]: {
        ...current[key],
        [field]: value,
      },
    }));

    setSuccessKey(null);
    setError("");
  }

  async function handleSave(key: AboutPageMediaKey) {
    setSavingKey(key);
    setError("");
    setSuccessKey(null);

    try {
      const supabase = createClient();

      await upsertAboutPageMedia(supabase, key, media[key]);

      setSuccessKey(key);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save this image.",
      );
    } finally {
      setSavingKey(null);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-sm text-neutral-600">
        Loading About page media...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-neutral-900">
          About Page Media
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Manage the introduction image, hero carousel images and team
          photograph. Upload and save each image separately.
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        {ABOUT_PAGE_MEDIA_KEYS.map((key) => (
          <section
            key={key}
            className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5"
          >
            <div>
              <h3 className="font-semibold text-neutral-900">
                {MEDIA_LABELS[key]}
              </h3>

              <p className="mt-1 text-xs text-neutral-500">
                {key === "intro"
                  ? "Displayed in the About page introduction section."
                  : key === "team_image"
                    ? "Displayed below the team profiles on the About page."
                    : "Used as an individual slide in the About page hero carousel."}
              </p>
            </div>

            <ImageUpload
              value={media[key].imageUrl}
              alt={media[key].altText}
              folder="about"
              onChange={(url) =>
                updateMedia(key, "imageUrl", url)
              }
            />

            <div className="grid gap-2">
              <label
                htmlFor={`about-alt-${key}`}
                className="text-sm font-medium text-neutral-800"
              >
                Image alt text
              </label>

              <input
                id={`about-alt-${key}`}
                type="text"
                value={media[key].altText}
                onChange={(event) =>
                  updateMedia(key, "altText", event.target.value)
                }
                placeholder="Describe the photograph"
                className="min-h-11 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleSave(key)}
                disabled={savingKey !== null}
                className="min-h-11 rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingKey === key ? "Saving..." : "Save Image"}
              </button>

              {successKey === key && (
                <p
                  role="status"
                  className="text-sm text-green-700"
                >
                  Saved successfully.
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
