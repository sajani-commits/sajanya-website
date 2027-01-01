"use client";

import { useState } from "react";
import styles from "./CopyButton.module.css";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [text, setText] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setText("Copied");
    } catch {
      setText("Failed");
    }
    setTimeout(() => setText("Copy"), 1600);
  }

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={text === "Copy" ? label : text}>
      {text}
    </button>
  );
}
