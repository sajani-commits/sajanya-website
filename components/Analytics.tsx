"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import styles from "./Analytics.module.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
const isEnabled = /^G-[A-Z0-9]+$/.test(GA_ID);
const STORAGE_KEY = "analytics-consent";
const CHANGE_EVENT = "analytics-consent-change";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function readChoice(): Choice | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return "denied"; // storage is blocked, so do not track
  }
}

function saveChoice(choice: Choice | null) {
  try {
    if (choice) localStorage.setItem(STORAGE_KEY, choice);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // nothing to save to
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function loadGoogleAnalytics() {
  if (document.getElementById("google-analytics")) return;
  window.dataLayer = window.dataLayer ?? [];
  // gtag only understands the arguments object, not an array
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", GA_ID);

  const script = document.createElement("script");
  script.id = "google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

/** Google Analytics, loaded only after the visitor agrees. */
export function Analytics() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "denied" as const);

  useEffect(() => {
    if (isEnabled && choice === "granted") loadGoogleAnalytics();
  }, [choice]);

  if (!isEnabled || choice) return null;

  return (
    <section className={styles.notice} aria-label="Cookie choice">
      <p>
        Can I use Google Analytics cookies to see which pages are useful? <Link href="/privacy">Privacy policy</Link>
      </p>
      <div>
        <button onClick={() => saveChoice("denied")}>No, thanks</button>
        <button onClick={() => saveChoice("granted")}>Yes, that&apos;s fine</button>
      </div>
    </section>
  );
}

/** Lets visitors change their mind, shown on the privacy page. */
export function AnalyticsChoice() {
  if (!isEnabled) return null;
  return (
    <button
      className={styles.reset}
      onClick={() => {
        saveChoice(null);
        window.location.reload(); // stops analytics that is already running
      }}
    >
      Change my cookie choice
    </button>
  );
}
