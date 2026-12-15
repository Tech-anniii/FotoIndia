
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import ImageUpload from "@/components/admin/ImageUpload";
import {
  getAboutTeamMembers,
  upsertAboutTeamMember,
  type AboutTeamMember,
  type AboutTeamMemberKey,
} from "@/lib/supabase/about-team";

const memberLabels = [
  "First Team Member",
  "Second Team Member",
  "Third Team Member",
];

export default function AboutTeamManager() {
  const [members, setMembers] = useState<AboutTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] =
    useState<AboutTeamMemberKey | null>(null);
  const [error, setError] = useState("");
  const [successKey, setSuccessKey] =
    useState<AboutTeamMemberKey | null>(null);

  useEffect(() => {
    async function loadMembers() {
      try {
        const data = await getAboutTeamMembers(createClient());
        setMembers(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load team members.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, []);

  function updateMember(
    memberKey: AboutTeamMemberKey,
    field: keyof Omit<AboutTeamMember, "memberKey">,
    value: string,
  ) {
    setMembers((current) =>
      current.map((member) =>
        member.memberKey === memberKey
          ? { ...member, [field]: value }
          : member,
      ),
    );

    setSuccessKey(null);
  }

  async function handleSave(member: AboutTeamMember) {
    setSavingKey(member.memberKey);
    setError("");
    setSuccessKey(null);

    try {
      await upsertAboutTeamMember(
        createClient(),
        member.memberKey,
        {
          name: member.name.trim(),
          imageUrl: member.imageUrl,
          altText: member.altText.trim(),
          introduction: member.introduction.trim(),
          portfolioUrl: member.portfolioUrl.trim(),
        },
      );

      setSuccessKey(member.memberKey);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save team member.",
      );
    } finally {
      setSavingKey(null);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-sm text-[#79695d]">
        Loading team members...
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl text-[#392b24]">
          About — Team Introductions
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#79695d]">
          Manage the three people featured in the About page
          introduction. Each profile has its own portrait,
          introduction and portfolio link.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-8 xl:grid-cols-2">
        {members.map((member, index) => (
          <article
            key={member.memberKey}
            className="space-y-5 rounded-xl border border-[#e7ddd3] bg-white p-5 sm:p-6"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9b795c]">
                {memberLabels[index]}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#392b24]">
                Profile {index + 1}
              </h3>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-[#392b24]">
                Portrait Image
              </label>

              <ImageUpload
                value={member.imageUrl}
                alt={member.altText}
                onChange={(url) =>
                  updateMember(member.memberKey, "imageUrl", url)
                }
                folder="about"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor={`team-name-${index}`}
                className="block text-sm font-medium text-[#392b24]"
              >
                Name
              </label>
              <input
                id={`team-name-${index}`}
                value={member.name}
                onChange={(event) =>
                  updateMember(member.memberKey, "name", event.target.value)
                }
                placeholder="Enter person's name"
                className="w-full rounded-lg border border-[#e7ddd3] px-4 py-3 text-sm outline-none focus:border-[#9b795c]"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor={`team-alt-${index}`}
                className="block text-sm font-medium text-[#392b24]"
              >
                Image Alt Text
              </label>
              <input
                id={`team-alt-${index}`}
                value={member.altText}
                onChange={(event) =>
                  updateMember(member.memberKey, "altText", event.target.value)
                }
                placeholder="Describe the portrait"
                className="w-full rounded-lg border border-[#e7ddd3] px-4 py-3 text-sm outline-none focus:border-[#9b795c]"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor={`team-intro-${index}`}
                className="block text-sm font-medium text-[#392b24]"
              >
                Introduction / About
              </label>
              <textarea
                id={`team-intro-${index}`}
                value={member.introduction}
                onChange={(event) =>
                  updateMember(
                    member.memberKey,
                    "introduction",
                    event.target.value,
                  )
                }
                rows={5}
                placeholder="Write a short introduction..."
                className="w-full resize-y rounded-lg border border-[#e7ddd3] px-4 py-3 text-sm leading-6 outline-none focus:border-[#9b795c]"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor={`team-portfolio-${index}`}
                className="block text-sm font-medium text-[#392b24]"
              >
                Portfolio Link
              </label>
              <input
                id={`team-portfolio-${index}`}
                value={member.portfolioUrl}
                onChange={(event) =>
                  updateMember(
                    member.memberKey,
                    "portfolioUrl",
                    event.target.value,
                  )
                }
                placeholder="/portfolio or https://example.com"
                className="w-full rounded-lg border border-[#e7ddd3] px-4 py-3 text-sm outline-none focus:border-[#9b795c]"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#eee5dc] pt-5">
              <div className="text-xs text-green-700">
                {successKey === member.memberKey
                  ? "Changes saved successfully."
                  : ""}
              </div>

              <button
                type="button"
                onClick={() => handleSave(member)}
                disabled={savingKey !== null}
                className="rounded-lg bg-[#392b24] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition hover:bg-[#594437] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingKey === member.memberKey
                  ? "Saving..."
                  : "Save Profile"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
