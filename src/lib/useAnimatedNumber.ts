"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mjuk övergång mellan numeriska värden. Respekterar reducerad rörelse.
 * All state-uppdatering sker i requestAnimationFrame.
 */
export function useAnimatedNumber(target: number, duration = 420): number {
  const [display, setDisplay] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    if (reduce || from === target || !Number.isFinite(from)) {
      frame = requestAnimationFrame(() => {
        current.current = target;
        setDisplay(target);
      });
      return () => cancelAnimationFrame(frame);
    }

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = from + (target - from) * eased;
      current.current = value;
      setDisplay(value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return display;
}
