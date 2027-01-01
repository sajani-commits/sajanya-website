"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import styles from "@/app/admin/admin.module.css";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
      });
      if (response.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      const result: { error?: string } = await response.json().catch(() => ({}));
      setError(result.error ?? "Could not sign in.");
    } catch {
      setError("No connection. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form className={styles.form} method="post" onSubmit={signIn}>
      <label>
        Email
        <input name="email" type="email" autoComplete="username" maxLength={254} required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" maxLength={200} required />
      </label>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
