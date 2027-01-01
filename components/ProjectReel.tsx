"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import cards from "./ProjectCard.module.css";
import styles from "./ProjectReel.module.css";

// How many cards pass by while the section is pinned. The arrows reach the rest.
const CARDS_ON_SCROLL = 3;
const SCROLL_SPEED = 1.4;

type Props = { projects: Pick<Project, "slug" | "title" | "summary">[] };

/** Pinned section where scrolling down moves the project cards sideways. */
export function ProjectReel({ projects }: Props) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const shift = useRef(0); // extra distance added with the arrows

  const measure = useCallback(() => {
    const sectionEl = section.current;
    const viewportEl = viewport.current;
    const reelEl = reel.current;
    const [first, second] = reelEl?.children ?? [];
    if (!sectionEl || !viewportEl || !(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return null;

    const step = second.offsetLeft - first.offsetLeft;
    const total = Math.max(0, reelEl!.scrollWidth - viewportEl.clientWidth);
    const scrollLimit = Math.min(total, CARDS_ON_SCROLL * step);
    const top = sectionEl.getBoundingClientRect().top;
    const fromScroll = Math.min(scrollLimit, Math.max(0, -top * SCROLL_SPEED));
    return { step, total, scrollLimit, top, fromScroll };
  }, []);

  const update = useCallback(() => {
    const size = measure();
    if (!size || !reel.current || !progress.current) return;
    if (size.top > 0) shift.current = 0;
    const x = Math.min(size.total, Math.max(0, size.fromScroll + shift.current));
    reel.current.style.transform = `translateX(${-x}px)`;
    progress.current.style.width = `${size.scrollLimit ? Math.min(1, x / (size.scrollLimit * 0.95)) * 100 : 100}%`;
  }, [measure]);

  /** Slides to a position with an animation, for the arrows and keyboard focus. */
  const slideBy = useCallback(
    (distance: number) => {
      const size = measure();
      if (!size || !reel.current) return;
      const target = Math.min(size.total, Math.max(0, size.fromScroll + shift.current + distance));
      shift.current = target - size.fromScroll;
      reel.current.classList.add(styles.sliding!);
      update();
      setTimeout(() => reel.current?.classList.remove(styles.sliding!), 400);
    },
    [measure, update],
  );

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  function step(direction: 1 | -1) {
    const size = measure();
    if (size) slideBy(direction * size.step);
  }

  /** Brings a card into view when someone reaches it with the Tab key. */
  function reveal(card: HTMLElement) {
    const area = viewport.current?.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    if (!area) return;
    if (box.right > area.right) slideBy(box.right - area.right + 24);
    else if (box.left < area.left) slideBy(box.left - area.left - 24);
  }

  return (
    <section className={styles.section} id="projects" ref={section}>
      <div className={styles.viewport} ref={viewport}>
        <div className={styles.heading}>
          <h2 className="display">My Projects</h2>
          <div className={styles.controls}>
            <button onClick={() => step(-1)} aria-label="Previous project">
              ←
            </button>
            <button onClick={() => step(1)} aria-label="Next project">
              →
            </button>
            <Link href="/projects">View all</Link>
          </div>
        </div>

        <div className={styles.reel} ref={reel}>
          {projects.map((project) => (
            <article
              key={project.slug}
              className={`${cards.card} ${styles.item}`}
              onFocus={(event) => {
                if (event.target.matches(":focus-visible")) reveal(event.currentTarget);
              }}
            >
              <h3 className="display">{project.title}</h3>
              <p>{project.summary}</p>
              <Link href={`/projects/${project.slug}`} aria-label={`Read more about ${project.title}`}>
                Read more →
              </Link>
            </article>
          ))}
        </div>

        <div className={styles.progress} aria-hidden="true">
          <span ref={progress} />
        </div>
      </div>
    </section>
  );
}
