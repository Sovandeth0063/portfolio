import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { perspectivesData } from "../data/content";
import { Reveal } from "./Motion";

export default function Principles() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [folderOpen, setFolderOpen] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % perspectivesData.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = perspectivesData[activeIdx];

  return (
    <div>
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
        <div className="space-y-3">
          <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
            Built for{" "}
            <span className="font-serif italic font-normal">
              clarity, speed &amp; trust
            </span>
          </h3>
        </div>
        <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
          Select any note above the folder or cycle through verified
          engineering principles behind my AI and public-sector work.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Interactive Hover-to-Fan Obsidian Folder Widget (Frames #21–#22) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            onMouseEnter={() => setFolderOpen(true)}
            onMouseLeave={() => setFolderOpen(false)}
            className="relative flex flex-col items-center pt-24"
          >
            {/* Floating Selectable Note Pills — tucked behind folder at rest, fan out on hover/click */}
            <div
              className={`absolute top-0 inset-x-[-28px] z-20 flex flex-wrap justify-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                folderOpen
                  ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                  : "opacity-0 translate-y-16 scale-90 pointer-events-none"
              }`}
            >
              {perspectivesData.map((item, idx) => {
                const isSelected = idx === activeIdx;
                const tilt =
                  idx % 2 === 0 ? "-rotate-2" : "rotate-2";
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium shadow-lg transition-all duration-300 ${tilt} hover:rotate-0 ${
                      isSelected
                        ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 scale-105"
                        : "border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#18181D] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                    }`}
                  >
                    {item.pill}
                  </button>
                );
              })}
            </div>

            {/* Folder Visual (click toggles fan on touch devices) */}
            <button
              type="button"
              onClick={() => setFolderOpen((o) => !o)}
              className="relative w-64 text-left focus:outline-none group"
            >
              <div className="h-5 w-24 rounded-t-xl border-t border-x border-zinc-300 dark:border-white/15 bg-zinc-200 dark:bg-[#17171C] transition-colors group-hover:border-zinc-400 dark:group-hover:border-white/30" />
              <div className="relative -mt-px rounded-2xl rounded-tl-none border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#111114] p-6 shadow-2xl transition-all duration-300 group-hover:border-zinc-400 dark:group-hover:border-white/30">
                <div
                  className={`mx-auto mb-4 h-14 w-44 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.06] transition-transform duration-500 ${
                    folderOpen ? "-translate-y-3" : "translate-y-0"
                  }`}
                />
                <div className="text-center">
                  <p className="font-serif italic text-xl text-zinc-950 dark:text-white">
                    Engineering Notes
                  </p>
                  <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-400">
                    {perspectivesData.length} PERSPECTIVES
                  </p>
                </div>
              </div>
            </button>

            <p className="mt-3 font-mono text-[12px] tracking-wider text-zinc-600 dark:text-zinc-400">
              {folderOpen
                ? "Click any floating note to inspect"
                : "Hover or click folder to fan notes"}
            </p>
          </div>
        </div>

        {/* Right: Editorial Quote Spotlight */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-3 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
              <span>
                0{activeIdx + 1} / 0{perspectivesData.length}
              </span>
              <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                {current.category}
              </span>
              <span className="hidden sm:inline">· {current.pill}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 dark:border-white/10 px-2.5 py-1 font-mono text-[12px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              >
                {paused ? (
                  <>
                    <Play className="h-2.5 w-2.5" /> Play
                  </>
                ) : (
                  <>
                    <Pause className="h-2.5 w-2.5" /> Hold
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx(
                    (i) =>
                      (i - 1 + perspectivesData.length) %
                      perspectivesData.length
                  )
                }
                aria-label="Previous note"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((i) => (i + 1) % perspectivesData.length)
                }
                aria-label="Next note"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <blockquote
            key={current.id}
            className="animate-quote-fade font-serif italic text-2xl sm:text-3xl leading-snug text-zinc-900 dark:text-zinc-100"
          >
            “{current.quote}”
          </blockquote>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/[0.04] font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">
                HS
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-950 dark:text-white">
                  {current.author}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{current.role}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              {current.badge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
