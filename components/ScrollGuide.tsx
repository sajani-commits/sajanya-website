"use client";

import { useEffect } from "react";

const SETTLE_DELAY = 170;
const PROJECTS_PAUSE = 1000;
const JUMP_TIME = 1600;
const SCROLL_KEYS = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "End", "Home"];

const byId = (id: string) => document.getElementById(id);

/**
 * Two small scrolling helpers for the home page on larger screens:
 *  - when scrolling stops just before a section, it moves on so the section fills the screen
 *  - My Projects rests for a second when it arrives, before its cards start to move
 */
export function ScrollGuide() {
  useEffect(() => {
    let settleTimer: ReturnType<typeof setTimeout>;
    let lastY = window.scrollY;
    let direction = 0;
    // While a link takes the visitor to a section, leave the scrolling alone
    let jumpingUntil = window.location.hash ? performance.now() + JUMP_TIME : 0;
    let restingUntil = 0;
    let hasRested = false;

    const isActive = () => window.innerWidth >= 760;
    const isResting = () => performance.now() < restingUntil;
    const isJumping = () => performance.now() < jumpingUntil;

    function settle() {
      if (!isActive() || isJumping() || isResting()) return;
      const [nearest] = ["experience", "projects", "contact"]
        .map((id) => byId(id)?.getBoundingClientRect().top ?? 0)
        .filter((top) => top * direction > 2 && Math.abs(top) < window.innerHeight * 0.45)
        .sort((a, b) => Math.abs(a) - Math.abs(b));
      if (nearest) window.scrollTo({ top: window.scrollY + nearest });
    }

    function restAtProjects(y: number) {
      const section = byId("projects");
      if (!section || !isActive()) return;
      const start = Math.round(section.getBoundingClientRect().top + window.scrollY);

      if (isResting()) {
        if (Math.abs(y - start) > 1) window.scrollTo({ top: start, behavior: "instant" });
        return;
      }
      if (y < start - window.innerHeight * 0.4) hasRested = false;
      if (y < start - 1 || hasRested) return;

      hasRested = true;
      if (direction > 0 && !isJumping() && y < start + window.innerHeight) {
        restingUntil = performance.now() + PROJECTS_PAUSE;
        window.scrollTo({ top: start, behavior: "instant" });
      }
    }

    function onScroll() {
      const y = window.scrollY;
      if (y !== lastY) direction = y > lastY ? 1 : -1;
      lastY = y;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, SETTLE_DELAY);
      restAtProjects(y);
    }

    function startJump() {
      jumpingUntil = performance.now() + JUMP_TIME;
    }

    function onClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a, button")) startJump();
    }

    function onWheel(event: WheelEvent) {
      if (isResting() && !event.ctrlKey) event.preventDefault();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (isResting() && SCROLL_KEYS.includes(event.key)) event.preventDefault();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", startJump);
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", startJump);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
