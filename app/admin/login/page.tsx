"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [invalidFields, setInvalidFields] = useState({
    email: false,
    password: false,
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError("We couldn't sign you in. Check your email and password.");
        setInvalidFields({ email: true, password: true });
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Sign-in is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function clearLoginError() {
    setError("");
    setInvalidFields({ email: false, password: false });
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen flex items-center justify-center bg-neutral-950 px-6"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <div className="mb-8 text-center">
          <h1 className="flex justify-center">
            <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              className="mx-auto h-8 w-auto object-contain sm:h-10"
            />
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Admin Dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-neutral-700"
            >
              Email <span className="font-normal">(required)</span>
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              aria-invalid={invalidFields.email}
              aria-describedby={error ? "login-error" : undefined}
              onInvalid={() =>
                setInvalidFields((current) => ({ ...current, email: true }))
              }
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearLoginError();
              }}
              placeholder="admin@example.com"
              className="w-full rounded-lg border border-[var(--control-border)] px-4 py-3 placeholder:text-neutral-600 focus-visible:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-neutral-700"
            >
              Password <span className="font-normal">(required)</span>
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              aria-invalid={invalidFields.password}
              aria-describedby={error ? "login-error" : undefined}
              onInvalid={() =>
                setInvalidFields((current) => ({ ...current, password: true }))
              }
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearLoginError();
              }}
              placeholder="••••••••"
              className="w-full rounded-lg border border-[var(--control-border)] px-4 py-3 placeholder:text-neutral-600 focus-visible:border-black"
            />
          </div>

          {error && (
            <div
              id="login-error"
              role="alert"
              className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black px-4 py-3 font-medium text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:cursor-wait disabled:bg-neutral-600"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>
      </div>
    </main>
  );
}