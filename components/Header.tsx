"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navigation, site, type SectionId } from "@/data/site";
import { Icon } from "./icons";
import styles from "./Header.module.css";

/** Finds which part of the home page is on screen. */
function visibleSection(): SectionId | null {
  const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
  const half = window.innerHeight / 2;
  const atBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 4;

  if (atBottom || top("contact") < half) return "contact";
  if (top("projects") < half) return "projects";
  if (top("experience") < half) return "experience";
  if (top("about") < window.innerHeight * 0.86) return "about";
  return null;
}

export function Header() {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const [section, setSection] = useState<SectionId | null>(null);

  // Other sections leave room for the bar, so share its size with the stylesheets
  useEffect(() => {
    const measure = () => {
      if (!bar.current) return;
      const root = document.documentElement.style;
      root.setProperty("--header-height", `${bar.current.offsetHeight}px`);
      root.setProperty("--header-bottom", `${bar.current.getBoundingClientRect().bottom}px`);
    };
    const observer = new ResizeObserver(measure);
    if (bar.current) observer.observe(bar.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => setSection(visibleSection());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  let current: SectionId | null = null;
  if (pathname === "/") current = section;
  else if (pathname.startsWith("/projects")) current = "projects";
  else if (pathname.startsWith("/blog")) current = "blog";

  function goToTop(event: MouseEvent) {
    if (pathname !== "/") return;
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  return (
    <header className={styles.bar} ref={bar}>
      <Link href="/" className={styles.logo} onClick={goToTop}>
        {site.firstName} <em>Nandakumar</em>
        <small>{site.tagline}</small>
      </Link>

      <nav className={styles.links} aria-label="Main">
        {navigation.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={current === item.id ? styles.current : undefined}
            aria-current={current === item.id ? "true" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className={styles.actions}>
        <a className={styles.linkedin} href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile">
          in
        </a>
        <a className={styles.download} href={site.cv} download>
          <Icon name="download" />
          Download CV
        </a>
      </div>
    </header>
  );
}
