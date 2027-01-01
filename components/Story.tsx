"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { about, stats } from "@/data/experience";
import styles from "./Story.module.css";

const COUNT_UP_MS = 1600;
const WAVE_POINTS = 48;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** A wavy line between two points. Both ends stay still, only the wave between them moves. */
function wavePath(x1: number, y1: number, x2: number, y2: number, amplitude: number, waves: number, phase: number) {
  const length = Math.hypot(x2 - x1, y2 - y1) || 1;
  const dx = (x2 - x1) / length;
  const dy = (y2 - y1) / length;
  let path = "";
  for (let i = 0; i <= WAVE_POINTS; i++) {
    const t = i / WAVE_POINTS;
    const offset = amplitude * Math.sin(t * waves * 2 * Math.PI - phase) * Math.sqrt(Math.sin(Math.PI * t));
    const x = x1 + dx * length * t - dy * offset;
    const y = y1 + dy * length * t + dx * offset;
    path += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return path;
}

/**
 * The scroll story after the hero: the screen closes into a circle with the numbers around it,
 * then the circle opens again into the About section.
 */
export function Story() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const door = useRef<HTMLDivElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);
  const aboutPanel = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const trackEl = track.current;
    const stageEl = stage.current;
    const doorEl = door.current;
    const summaryEl = summary.current;
    const aboutEl = aboutPanel.current;
    const linesEl = lines.current;
    if (!trackEl || !stageEl || !doorEl || !summaryEl || !aboutEl || !linesEl) return;

    const statEls = [...stageEl.querySelectorAll<HTMLElement>("[data-stat]")];
    const counters = [...stageEl.querySelectorAll<HTMLElement>("[data-count]")];
    const paths = [...linesEl.querySelectorAll("path")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let countStart: number | null = null;

    function countUp(now: number) {
      if (countStart === null) return;
      const progress = reducedMotion ? 1 : clamp((now - countStart) / COUNT_UP_MS);
      for (const counter of counters) {
        counter.textContent = String(Math.round(Number(counter.dataset.count) * progress));
      }
    }

    function draw(now: number) {
      frame = 0;
      if (!trackEl || !stageEl || !doorEl || !summaryEl || !aboutEl || !linesEl) return;

      const width = stageEl.clientWidth;
      const height = stageEl.clientHeight;
      const isPhone = window.innerWidth < 760;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const header = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(isPhone ? "--header-height" : "--header-bottom"),
      );

      const progress = clamp(-trackEl.getBoundingClientRect().top / (trackEl.offsetHeight - height));
      const opening = clamp((progress - 0.6) / 0.22);
      const closed = clamp(progress / 0.25) * (1 - opening);

      // The door shrinks from the full screen to a circle and back
      const size = isPhone
        ? Math.min(width * 0.4, height - header - 300)
        : Math.min(height * 0.34, width * 0.18, 17 * rem);
      const top = (height + header - size) / 2;
      const insetX = ((width - size) / 2) * closed;
      const radiusTop = opening ? (size / 2) * closed : 1.75 * rem + (size / 2 - 1.75 * rem) * closed;
      const radiusBottom = (size / 2) * closed;
      doorEl.style.setProperty("--closed", String(closed));
      doorEl.style.clipPath =
        `inset(${top * closed}px ${insetX}px ${(height - size - top) * closed}px ${insetX}px ` +
        `round ${radiusTop}px ${radiusTop}px ${radiusBottom}px ${radiusBottom}px)`;

      summaryEl.style.opacity = String(1 - clamp(opening * 2.5));
      aboutEl.style.opacity = String(clamp(opening * 2 - 0.8));
      aboutEl.classList.toggle(styles.open!, opening > 0.55);

      // Numbers and lines
      const shown = clamp((progress - 0.2) / 0.12);
      const visible = shown * (1 - clamp(opening * 3));
      if (shown > 0.3 && countStart === null) countStart = now;
      if (shown === 0) countStart = null;
      countUp(now);

      const centreX = width / 2;
      const centreY = top + size / 2;
      const phase = reducedMotion ? 0 : now / 520 + window.scrollY / 70;
      linesEl.style.opacity = String(visible);

      statEls.forEach((stat, index) => {
        stat.style.opacity = String(visible);
        const onRight = stat.dataset.stat === "right";
        const gap = 0.6 * rem;
        const [value, label] = stat.children as unknown as [HTMLElement, HTMLElement];

        let x: number;
        let y: number;
        if (isPhone) {
          // Aim at the line of text that keeps clear of its neighbours
          const isAbove = stat.offsetTop + value.offsetHeight < centreY;
          const isLowest = index % 4 === 3;
          const text = isAbove || isLowest ? label : value;
          x = stat.offsetLeft + text.offsetLeft + (onRight ? -gap : text.offsetWidth + gap);
          y = stat.offsetTop + text.offsetTop + text.offsetHeight * 0.55;
        } else {
          x = stat.offsetLeft + (onRight ? -gap : stat.offsetWidth + gap);
          y = stat.offsetTop + stat.offsetHeight / 2;
        }

        const distance = Math.hypot(x - centreX, y - centreY) || 1;
        const edgeX = centreX + ((x - centreX) * size) / 2 / distance;
        const edgeY = centreY + ((y - centreY) * size) / 2 / distance;
        const waves = Math.max(1, Math.round((distance - size / 2) / (4.6 * rem)));
        paths[index]?.setAttribute(
          "d",
          wavePath(x, y, edgeX, edgeY, (isPhone ? 0.32 : 0.5) * rem, waves, phase),
        );
      });

      // Keep the lines moving while they are on screen
      if (visible > 0 && !reducedMotion) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.fonts.ready.then(schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section className={styles.track} ref={track} aria-label="Summary and about me">
      <span id="about" className={styles.anchor} />
      <div className={styles.stage} ref={stage}>
        <svg className={styles.lines} ref={lines} aria-hidden="true">
          {stats.map((stat) => (
            <path key={stat.label} />
          ))}
        </svg>

        {stats.map((stat, index) => (
          <p
            key={stat.label}
            data-stat={stat.side}
            className={`${styles.stat} ${styles[stat.side]} ${styles[`row${(index % 4) + 1}`]}`}
          >
            <span className={styles.value}>
              {stat.value === undefined ? (
                stat.text
              ) : (
                <>
                  <span data-count={stat.value}>{stat.value}</span>
                  {stat.suffix}
                </>
              )}
            </span>
            <span className={styles.label}>{stat.label}</span>
          </p>
        ))}

        <div className={styles.door} ref={door}>
          <h2 className={`display ${styles.summary}`} ref={summary}>
            In summary,
            <br />I have...
          </h2>
          <div className={styles.about} ref={aboutPanel}>
            <Image
              className={styles.portrait}
              src="/images/sajanya-about.webp"
              alt="Sajanya Nandakumar smiling, in a black shirt with a brown belt"
              width={786}
              height={1204}
              sizes="(min-width: 760px) 40vw, 40vw"
            />
            <div className={styles.text}>
              <h2 className="display">
                A bit about <em>myself…</em>
              </h2>
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
