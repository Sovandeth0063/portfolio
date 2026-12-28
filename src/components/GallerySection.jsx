import React, { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { galleryData, personalData } from "../data/content";
import Dialog from "./Dialog";
import Picture from "./Picture";
import { Reveal } from "./Motion";

export default function GallerySection() {
  const [activeFrame, setActiveFrame] = useState(null);

  const leftFrames = galleryData.frames.filter((f) =>
    f.position.includes("left")
  );
  const rightFrames = galleryData.frames.filter((f) =>
    f.position.includes("right")
  );

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle Vertical Starlight Streaks (inspired by Screenshot 10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0px, transparent 68px, rgba(255,255,255,0.08) 68px, rgba(255,255,255,0.08) 69px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1140px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Floating Frames */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            {leftFrames.map((frame, i) => (
              <Reveal key={frame.id} direction="left" distance={14} delay={i * 90}>
                <button
                  type="button"
                  onClick={() => setActiveFrame(frame)}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-zinc-300 dark:border-white/12 bg-zinc-900 shadow-2xl text-left transition-transform duration-300 hover:scale-[1.02] ${
                    i === 0 ? "lg:-rotate-2" : "lg:rotate-1"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <Picture
                      src={frame.image}
                      sizes="(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw"
                      alt={frame.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                      {frame.subtitle}
                    </p>
                    <p className="mt-0.5 font-serif italic text-xl text-white">
                      {frame.title}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 font-mono text-[12px] text-zinc-300">
                      Click to inspect <ArrowUpRight className="h-3 w-3" />
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Center Editorial Card */}
          <Reveal className="lg:col-span-4 order-1 lg:order-2" distance={16}>
            <div className="rounded-3xl border border-zinc-300 dark:border-white/12 bg-white/95 dark:bg-[#111114]/95 backdrop-blur-xl p-8 sm:p-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] space-y-6">
              <p className="eyebrow-mono">{galleryData.eyebrow}</p>

              <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.05]">
                {galleryData.titlePlain}
                <br />
                <span className="font-serif italic font-normal">
                  {galleryData.titleItalic}
                </span>
              </h2>

              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {galleryData.description}
              </p>

              <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400 pt-2">
                {galleryData.metaLine}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={personalData.socialLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/20 px-4 py-2 text-xs font-medium text-zinc-900 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 transition-colors"
                >
                  <span>GitHub {personalData.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={personalData.socialLinks[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Floating Frames */}
          <div className="lg:col-span-4 space-y-6 order-3">
            {rightFrames.map((frame, i) => (
              <Reveal key={frame.id} direction="right" distance={14} delay={i * 90}>
                <button
                  type="button"
                  onClick={() => setActiveFrame(frame)}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-zinc-300 dark:border-white/12 bg-zinc-900 shadow-2xl text-left transition-transform duration-300 hover:scale-[1.02] ${
                    i === 0 ? "lg:rotate-2" : "lg:-rotate-1"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <Picture
                      src={frame.image}
                      sizes="(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw"
                      alt={frame.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                      {frame.subtitle}
                    </p>
                    <p className="mt-0.5 font-serif italic text-xl text-white">
                      {frame.title}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 font-mono text-[12px] text-zinc-300">
                      Click to inspect <ArrowUpRight className="h-3 w-3" />
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeFrame && (
        <Dialog
          label={activeFrame.title}
          onClose={() => setActiveFrame(null)}
          backdropClassName="z-[75] items-center bg-black/85 p-4"
          className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#111114] text-zinc-100 shadow-2xl"
        >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-widest text-zinc-400">
                  {activeFrame.subtitle}
                </p>
                <h3 className="font-serif italic text-2xl text-white">
                  {activeFrame.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFrame(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center">
              <Picture
                src={activeFrame.image}
                sizes="(min-width: 700px) 672px, 100vw"
                alt={activeFrame.title}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 text-sm text-zinc-300 leading-relaxed">
              {activeFrame.caption}
            </div>
        </Dialog>
      )}
    </section>
  );
}
