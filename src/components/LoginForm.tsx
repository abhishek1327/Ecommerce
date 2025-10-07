"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type FormState = {
  username: string;
  password: string;
};

export default function LoginForm() {
  const [form, setForm] = useState<FormState>({ username: "", password: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  function validate(values: FormState) {
    const e: Partial<FormState> = {};
    if (!values.username.trim()) e.username = "Username is required.";
    else if (values.username.length < 3) e.username = "Username must be at least 3 characters.";

    if (!values.password) e.password = "Password is required.";
    else if (values.password.length < 6) e.password = "Password must be at least 6 characters.";

    return e;
  }

  // Validate and open confirmation modal
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    // open confirmation modal instead of immediately submitting
    setConfirmOpen(true);
  }

  // Called when user confirms in the modal
  const router = useRouter();

  async function confirmAndSubmit() {
    setConfirmOpen(false);
    setSubmitting(true);
    try {
      // Simulated request - replace with real API call
      await new Promise((res) => setTimeout(res, 800));
      setMessage("Login successful (simulated). Redirecting...");
      // small delay to show message then redirect
      setTimeout(() => router.push("/dashboard"), 400);
    } catch (err) {
      setMessage("An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm">
      <div className="mb-4">
        <label htmlFor="username" className="block text-sm font-medium mb-1">
          Username
        </label>
        <input
          id="username"
          name="username"
          value={form.username}
          onChange={(e) => setForm((s) => ({ ...s, username: e.target.value }))}
          className="w-full rounded border px-3 py-2"
          aria-invalid={!!errors.username}
          aria-describedby={errors.username ? "username-error" : undefined}
          placeholder="Enter your username"
        />
        {errors.username && (
          <p id="username-error" className="text-sm text-red-600 mt-1">
            {errors.username}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
          className="w-full rounded border px-3 py-2"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          placeholder="Enter your password"
        />
        {errors.password && (
          <p id="password-error" className="text-sm text-red-600 mt-1">
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-foreground text-background px-4 py-2 disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>

        <button
          type="button"
          onClick={() => {
            setForm({ username: "", password: "" });
            setErrors({});
            setMessage(null);
          }}
          className="rounded border px-3 py-2"
        >
          Reset
        </button>
      </div>

      {message && <p className="mt-3 text-sm text-green-600">{message}</p>}

      {/* Confirmation modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={() => setConfirmOpen(false)} />
          <div className="relative z-10 w-full max-w-sm bg-white rounded shadow-lg p-4">
            <h2 className="text-lg font-semibold">Confirm sign in</h2>
            <p className="mt-2 text-sm">Proceed to sign in as <strong>{form.username || "(no username)"}</strong>?</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setConfirmOpen(false)} className="rounded border px-3 py-2">Cancel</button>
              <button onClick={confirmAndSubmit} className="rounded bg-foreground text-background px-3 py-2">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
