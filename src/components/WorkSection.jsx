import React, { useState, useRef } from "react";
import { Building2 } from "lucide-react";
import { highlightsData } from "../data/content";
import { BeamDivider } from "./Motion";

/** Work experience, competition, volunteering and education as stacking cards. */
export default function WorkSection() {
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const cardRefs = useRef([]);

  const scrollToTimelineCard = (idx) => {
    setActiveTimelineIdx(idx);
    const el = cardRefs.current[idx];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="work" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1140px]">
        <BeamDivider label="02 · WORK" className="mb-16" />

        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.06]">
            Experience{" "}
            <span className="font-serif italic font-normal">&amp; education</span>
          </h2>

          <div className="flex items-center gap-2">
            {highlightsData.timeline.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                aria-label={`Go to ${item.role}`}
                onClick={() => scrollToTimelineCard(idx)}
                className={`h-7 w-8 rounded-full font-mono text-[12px] transition-colors ${
                  activeTimelineIdx === idx
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold"
                    : "border border-zinc-300 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {item.index}
              </button>
            ))}
            <span className="ml-2 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
              2024 — 2026
            </span>
          </div>
        </div>

        {/* True Sticky Stacking Cards */}
        <div className="space-y-6 pb-8">
          {highlightsData.timeline.map((item, idx) => (
            <div
              key={item.index}
              ref={(el) => (cardRefs.current[idx] = el)}
              onMouseEnter={() => setActiveTimelineIdx(idx)}
              style={{
                top: `${96 + idx * 22}px`,
                zIndex: idx + 1,
              }}
              className="sticky rounded-2xl border border-zinc-300 dark:border-white/12 bg-white dark:bg-[#121216] p-6 sm:p-9 shadow-[0_-12px_40px_rgba(0,0,0,0.28)] transition-colors hover:border-zinc-500 dark:hover:border-white/25"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Building2 className="h-3.5 w-3.5 text-zinc-400" />
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {item.tag}
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">·</span>
                  <span>{item.organization}</span>
                </div>
                <span>{item.date}</span>
              </div>

              <h3 className="mt-3 font-serif italic text-3xl sm:text-4xl text-zinc-950 dark:text-white">
                {item.role}
              </h3>

              <div className="mt-5 space-y-2.5 border-t border-zinc-200 dark:border-white/[0.08] pt-5">
                {item.bullets.map((b, bIdx) => (
                  <p
                    key={bIdx}
                    className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 flex items-start gap-2.5"
                  >
                    <span className="text-zinc-600 dark:text-zinc-400">—</span>
                    <span>{b}</span>
                  </p>
                ))}
                <div className="pt-2 flex justify-end font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                  {item.index} / 0{highlightsData.timeline.length} · Scroll to
                  stack ↓
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
