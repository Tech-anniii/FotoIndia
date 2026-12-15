
import type { SupabaseClient } from "@supabase/supabase-js";

export type AboutTeamMemberKey =
  | "member_1"
  | "member_2"
  | "member_3";

export type AboutTeamMember = {
  memberKey: AboutTeamMemberKey;
  name: string;
  imageUrl: string;
  altText: string;
  introduction: string;
  portfolioUrl: string;
};

export type AboutTeamMemberInput = Omit<
  AboutTeamMember,
  "memberKey"
>;

const MEMBER_KEYS: AboutTeamMemberKey[] = [
  "member_1",
  "member_2",
  "member_3",
];

const emptyMember = (
  memberKey: AboutTeamMemberKey,
): AboutTeamMember => ({
  memberKey,
  name: "",
  imageUrl: "",
  altText: "",
  introduction: "",
  portfolioUrl: "",
});

export async function getAboutTeamMembers(
  client: SupabaseClient,
): Promise<AboutTeamMember[]> {
  const { data, error } = await client
    .from("about_team_members")
    .select(
      "member_key, name, image_url, alt_text, introduction, portfolio_url",
    );

  if (error) {
    throw error;
  }

  const members = new Map(
    (data ?? []).map((row) => [
      row.member_key,
      {
        memberKey: row.member_key as AboutTeamMemberKey,
        name: row.name,
        imageUrl: row.image_url,
        altText: row.alt_text,
        introduction: row.introduction,
        portfolioUrl: row.portfolio_url,
      },
    ]),
  );

  return MEMBER_KEYS.map(
    (key) => members.get(key) ?? emptyMember(key),
  );
}

export async function upsertAboutTeamMember(
  client: SupabaseClient,
  memberKey: AboutTeamMemberKey,
  input: AboutTeamMemberInput,
): Promise<void> {
  const { error } = await client
    .from("about_team_members")
    .upsert(
      {
        member_key: memberKey,
        name: input.name,
        image_url: input.imageUrl,
        alt_text: input.altText,
        introduction: input.introduction,
        portfolio_url: input.portfolioUrl,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "member_key" },
    );

  if (error) {
    throw error;
  }
}
