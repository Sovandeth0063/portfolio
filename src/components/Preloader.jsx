import React, { useEffect, useState } from "react";
import { personalData } from "../data/content";
import { usePrefersReducedMotion } from "./Motion";

/**
 * Brief editorial preloader inspired by IMG_0687.MP4 (Frame #01):
 * Giant italic serif counter (00 -> 100) in the bottom-right corner with
 * subtle centered wordmark. Skips automatically for prefers-reduced-motion.
 */
export default function Preloader({ onDone }) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reduced) {
      onDone?.();
      return;
    }

    let frameId;
    const duration = 850;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setExiting(true);
        setTimeout(() => onDone?.(), 360);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [reduced, onDone]);

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B] text-white transition-opacity duration-350 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle Centered Wordmark */}
      <div className="text-center space-y-2">
        <p className="font-mono text-[12px] uppercase tracking-[0.26em] text-zinc-400">
          {personalData.collectionTag}
        </p>
        <p className="font-serif italic text-3xl sm:text-4xl text-zinc-300">
          {personalData.name}
        </p>
      </div>

      {/* Bottom-Right Giant Editorial Counter */}
      <div className="fixed bottom-6 right-8 sm:bottom-10 sm:right-12 font-serif italic text-6xl sm:text-8xl leading-none text-white/90 tabular-nums">
        {String(progress).padStart(2, "0")}
      </div>

      {/* Bottom Hairline Progress */}
      <div className="fixed bottom-0 inset-x-0 h-[2px] bg-white/10">
        <div
          className="h-full bg-white origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
