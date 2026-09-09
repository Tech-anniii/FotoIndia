import { createClient } from "@/lib/supabase/server";

export default async function TestSupabasePage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("services")
    .select("*");

  return (
    <main className="p-10">
      <h1 className="mb-4 text-2xl font-bold">
        Supabase Test
      </h1>

      {error ? (
        <pre className="text-red-600">
          {JSON.stringify(error, null, 2)}
        </pre>
      ) : (
        <pre>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}