import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Command, Lock, Unlock } from "lucide-react";
import { personalData } from "../data/content";
import Picture from "./Picture";
import { usePrefersReducedMotion } from "./Motion";

const CYCLING_ROLES = [
  "AI Systems Builder",
  "Bilingual RAG Engineer",
  "Edge Vision Developer",
  "Data Science Student",
];

function AsciiMatrixBackdrop({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const chars = "01{}[]()<>=/+*#@:;._-AIQDRANTPYTORCH";
    const fontSize = 13;
    let cols = 0;
    let rows = 0;
    let grid = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(canvas.offsetWidth / (fontSize * 1.45));
      rows = Math.ceil(canvas.offsetHeight / (fontSize * 1.65));
      grid = Array.from({ length: cols * rows }, () => ({
        char: chars[Math.floor(Math.random() * chars.length)],
        alpha: Math.random() * 0.14,
        speed: 0.002 + Math.random() * 0.006,
        dir: Math.random() > 0.5 ? 1 : -1,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let tick = 0;
    const render = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      ctx.font = `400 ${fontSize}px "JetBrains Mono", monospace`;

      const isDark = theme === "dark";
      const baseRgb = isDark ? "212, 212, 216" : "39, 39, 42";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cell = grid[idx];
          if (!cell) continue;

          if (!prefersReduced) {
            cell.alpha += cell.speed * cell.dir;
            if (cell.alpha > 0.16) {
              cell.alpha = 0.16;
              cell.dir = -1;
            } else if (cell.alpha < 0.015) {
              cell.alpha = 0.015;
              cell.dir = 1;
              if (tick % 3 === 0) {
                cell.char = chars[Math.floor(Math.random() * chars.length)];
              }
            }
          }

          ctx.fillStyle = `rgba(${baseRgb}, ${cell.alpha.toFixed(3)})`;
          ctx.fillText(cell.char, c * fontSize * 1.45 + 8, r * fontSize * 1.65 + 16);
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black_30%,transparent_100%)]"
    />
  );
}

export default function Hero({ theme, onOpenCommand, onOpenInquiry }) {
  const [graphiteLocked, setGraphiteLocked] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % CYCLING_ROLES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle Animated ASCII Field */}
      <AsciiMatrixBackdrop theme={theme} />

      {/* Main 2-Column Hero Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1140px] my-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="animate-hero-1 flex flex-wrap items-center gap-4 font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400">
              <span>{personalData.collectionTag}</span>
              <span className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span>{personalData.handle.toUpperCase()}</span>
            </div>

            <div className="space-y-3 animate-hero-2">
              <h1 className="font-serif italic text-6xl sm:text-7xl lg:text-[5.25rem] leading-[0.95] tracking-[-0.02em] text-zinc-950 dark:text-white">
                {personalData.name}
              </h1>
              <p className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 font-light tracking-tight flex flex-wrap items-baseline gap-x-1.5">
                <span>{personalData.rolePrefix}</span>
                <span className="inline-block overflow-hidden align-bottom">
                  <span
                    key={CYCLING_ROLES[roleIdx]}
                    className="inline-block animate-quote-fade font-serif italic text-2xl sm:text-[1.85rem] text-zinc-900 dark:text-zinc-100"
                  >
                    {CYCLING_ROLES[roleIdx]}
                  </span>
                </span>
                <span>{personalData.locationText}</span>
              </p>
            </div>

            <p className="animate-hero-3 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {personalData.heroDescription}
            </p>

            {/* Primary CTA Pills */}
            <div className="animate-hero-3 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-6 py-2.5 text-xs sm:text-sm font-medium transition-all hover:opacity-90 hover:scale-[1.01]"
              >
                See Projects
              </a>
              <a
                href="#tech-stack"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 dark:hover:border-white/35 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                Explore Tech Stack
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 dark:hover:border-white/35 hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                Reach out...
              </button>
            </div>

            {/* Social Links + Quick Jump */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-zinc-600 dark:text-zinc-400">
              {personalData.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[12px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Command className="h-3 w-3" />
                <span>⌘K Quick Jump</span>
              </button>
            </div>
          </div>

          {/* Right Column — Framed Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-hero-4">
            <button
              type="button"
              onClick={() => setGraphiteLocked((prev) => !prev)}
              aria-pressed={graphiteLocked}
              className="group relative w-full max-w-[360px] rounded-2xl border border-zinc-300/80 dark:border-white/10 bg-zinc-100 dark:bg-[#111114] p-3 text-left shadow-[0_24px_70px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-zinc-400 dark:hover:border-white/25"
            >
              {/* Top Metadata Bar */}
              <div className="flex items-center justify-between px-2 pb-2.5 font-mono text-[12px] uppercase tracking-[0.15em] text-zinc-600 dark:text-zinc-400">
                <span>{personalData.handle.toUpperCase()}</span>
                <span>00 · PORTRAIT</span>
              </div>

              {/* Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-900">
                <Picture
                  src={personalData.profilePhoto}
                  sizes="334px" eager
                  alt={personalData.profilePhotoAlt}
                  className={`h-full w-full object-cover object-top transition-all duration-500 ${
                    graphiteLocked
                      ? "grayscale contrast-125 scale-[1.02]"
                      : "grayscale-0 group-hover:grayscale group-hover:contrast-125 group-hover:scale-[1.02]"
                  }`}
                />
                {/* Subtle Bottom Gradient Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                {/* Bottom Overlay Labels */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] text-zinc-300">
                  <span>
                    {graphiteLocked ? "GRAPHITE LOCKED" : "HOVER FOR GRAPHITE"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-400">
                    {graphiteLocked ? (
                      <>
                        <Lock className="h-3 w-3" />
                        Locked
                      </>
                    ) : (
                      <>
                        <Unlock className="h-3 w-3" />
                        Click to lock
                      </>
                    )}
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 flex justify-center">
        <a
          href="#projects"
          className="animate-scroll-cue inline-flex items-center font-mono text-[12px] uppercase tracking-[0.26em] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
        >
          SCROLL
        </a>
      </div>
    </section>
  );
}
