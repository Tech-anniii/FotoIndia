import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function TestSupabasePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  let diagnosticSucceeded = false;
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("services").select("id").limit(1);
    if (error) {
      console.error("Development Supabase diagnostic query failed.", {
        errorName: error.name,
      });
    } else {
      diagnosticSucceeded = true;
    }
  } catch (error) {
    console.error("Development Supabase diagnostic could not run.", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
  }

  return (
    <main id="main-content" tabIndex={-1} className="p-10">
      <h1 className="mb-4 text-2xl font-bold">Development-only Supabase diagnostic</h1>
      <p>
        {diagnosticSucceeded
          ? "The services query succeeded."
          : "The services query failed. Check the development server logs."}
      </p>
    </main>
  );
}