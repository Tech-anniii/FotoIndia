"use client";

import { useEffect, useState } from "react";
import ImageUpload from "@/components/admin/ImageUpload";
import { createClient } from "@/lib/supabase/client";
import {
  getAboutPageMedia,
  upsertAboutPageMedia,
} from "@/lib/supabase/about-page-media";

export default function AboutTeamImageSelector() {
  const [imageUrl, setImageUrl] = useState("");
  const [altText, setAltText] = useState("FotoIndia creative team");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const media = await getAboutPageMedia(createClient());

        setImageUrl(media.team_image.imageUrl);
        setAltText(
          media.team_image.altText || "FotoIndia creative team",
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load team photograph.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleSave() {
    if (!imageUrl) {
      setError("Please upload a team photograph first.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      await upsertAboutPageMedia(createClient(), "team_image", {
        imageUrl,
        altText: altText.trim() || "FotoIndia creative team",
      });

      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save team photograph.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-[#e7ddd3] bg-white p-6 text-sm text-[#79695d]">
        Loading team photograph...
      </div>
    );
  }

  return (
    <section className="space-y-5 rounded-xl border border-[#e7ddd3] bg-white p-5 sm:p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b795c]">
          About Page
        </p>

        <h3 className="mt-2 font-serif text-2xl text-[#392b24]">
          Landscape Team Photograph
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#79695d]">
          Upload one wide photograph showing your three-person creative
          team. This image appears below the team introduction on the
          public About page.
        </p>
      </div>

      <div className="max-w-2xl">
        <ImageUpload
          value={imageUrl}
          alt={altText}
          onChange={(url) => {
            setImageUrl(url);
            setSuccess(false);
            setError("");
          }}
          folder="about"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="about-team-alt"
          className="block text-sm font-medium text-[#392b24]"
        >
          Image description (alt text)
        </label>

        <input
          id="about-team-alt"
          type="text"
          value={altText}
          onChange={(event) => {
            setAltText(event.target.value);
            setSuccess(false);
          }}
          placeholder="FotoIndia creative team"
          className="w-full rounded-lg border border-[#e7ddd3] px-4 py-3 text-sm outline-none focus:border-[#9b795c]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eee5dc] pt-5">
        <div>
          {success && (
            <p className="text-sm text-green-700">
              Team photograph saved successfully.
            </p>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={!imageUrl || saving}
          className="rounded-lg bg-[#392b24] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition hover:bg-[#594437] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Team Photograph"}
        </button>
      </div>
    </section>
  );
}