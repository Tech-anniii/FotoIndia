import "server-only";

import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function getAdminAuthContext() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    if (error.name !== "AuthSessionMissingError") {
      console.error("Unable to verify the admin session.", {
        errorName: error.name,
      });
    }

    return {
      supabase,
      user: null,
      verificationFailed: error.name !== "AuthSessionMissingError",
    };
  }

  return {
    supabase,
    user: data.user,
    verificationFailed: false,
  };
}

export function isAdministrator(user: User | null): boolean {
  return user?.app_metadata?.is_admin === true;
}

export async function requireAdministratorClient() {
  const { supabase, user, verificationFailed } = await getAdminAuthContext();

  if (verificationFailed || !user) {
    throw new Error("Administrator authentication is required.");
  }

  if (!isAdministrator(user)) {
    throw new Error("Administrator access is required.");
  }

  return supabase;
}
