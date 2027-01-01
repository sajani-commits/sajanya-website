import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import styles from "./message.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.message}>
        <p className={`display ${styles.code}`} aria-hidden="true">
          404
        </p>
        <h1 className="display">This page is out of scope.</h1>
        <p>The link may be old, or the address may have a typo. These pages are still on track:</p>
        <nav aria-label="Suggested pages">
          <Link className={styles.primary} href="/">
            Back to home
          </Link>
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
