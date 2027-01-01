"use client";

import styles from "./message.module.css";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className={styles.message}>
      <h1 className="display">Something went wrong.</h1>
      <p>Please try again. If it keeps happening, come back a little later.</p>
      <nav>
        <button className={styles.primary} onClick={reset}>
          Try again
        </button>
      </nav>
    </main>
  );
}
