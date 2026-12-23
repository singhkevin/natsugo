"use client";

import { useEffect, useRef } from "react";

const COLS = 6;
const ROWS = 4;
const FRAMES = 22;
const SHEET = "/brand/daruma-frames.webp";

// The hero daruma: a brush comes in, paints the first eye and the doll rocks back upright. 22 rendered frames
// in one sheet, played once; press it to play again. With reduced motion (or no script) CSS shows the last frame.
export function DarumaPaint({ className = "" }: { className?: string }) {
  const box = useRef<HTMLButtonElement>(null);
  const raf = useRef(0);

  const play = (wait: number) => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const i = Math.min(FRAMES - 1, Math.max(0, Math.floor((now - start - wait) / 80)));
      el.style.backgroundPosition = `${((i % COLS) / (COLS - 1)) * 100}% ${(Math.floor(i / COLS) / (ROWS - 1)) * 100}%`;
      if (i < FRAMES - 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const sheet = new Image();
    sheet.onload = () => play(400);
    sheet.src = SHEET;
    return () => {
      sheet.onload = null;
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return <button ref={box} type="button" onClick={() => play(0)} aria-label="A blue daruma doll with one eye painted. Press to paint it again." className={`daruma-paint block ${className}`} />;
}
