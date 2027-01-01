"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "@/app/admin/admin.module.css";

async function send(path: string, method: "POST" | "PATCH" | "DELETE", body?: object) {
  const response = await fetch(path, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error();
}

function useAction() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setFailed(false);
    try {
      await action();
      router.refresh();
    } catch {
      setFailed(true);
    }
    setBusy(false);
  }

  return { busy, failed, run };
}

export function MessageActions({ id, isRead }: { id: string; isRead: boolean }) {
  const { busy, failed, run } = useAction();
  const [confirming, setConfirming] = useState(false);
  const path = `/api/admin/messages/${id}`;

  return (
    <div className={styles.actions}>
      <button className={styles.button} disabled={busy} onClick={() => run(() => send(path, "PATCH", { read: !isRead }))}>
        {isRead ? "Mark as unread" : "Mark as read"}
      </button>
      {confirming ? (
        <>
          <button className={styles.button} disabled={busy} onClick={() => run(() => send(path, "DELETE"))}>
            Delete for good
          </button>
          <button className={styles.button} disabled={busy} onClick={() => setConfirming(false)}>
            Keep it
          </button>
        </>
      ) : (
        <button className={styles.button} disabled={busy} onClick={() => setConfirming(true)}>
          Delete
        </button>
      )}
      {failed && <span className={styles.error}>That did not work. Please try again.</span>}
    </div>
  );
}

export function LogoutButton() {
  const { busy, run } = useAction();
  return (
    <button className={styles.button} disabled={busy} onClick={() => run(() => send("/api/admin/logout", "POST"))}>
      Sign out
    </button>
  );
}
