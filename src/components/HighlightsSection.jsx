import React, { useState } from "react";
import {
  FileText,
  Mail,
  Check,
  ArrowUpRight,
  RotateCw,
} from "lucide-react";
import { highlightsData, personalData } from "../data/content";
import Picture from "./Picture";
import Principles from "./Principles";
import AboutTabs from "./AboutTabs";
import SkillsSection from "./SkillsSection";
import CredentialsSection from "./CredentialsSection";
import { Reveal, BeamDivider } from "./Motion";

export default function HighlightsSection({
  onOpenResume,
  onOpenInquiry,
  onSelectProject,
  onSelectTech,
}) {
  const [passFlipped, setPassFlipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1140px]">
        {/* Section Beam Divider */}
        <BeamDivider label="03 · ABOUT" className="mb-16" />

        {/* About & Interactive 3D Flip Pass (Screenshot 8) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <Reveal className="lg:col-span-7 space-y-6">
            <p className="eyebrow-mono">WHO I AM</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.06]">
              {highlightsData.aboutHeadingPlain}{" "}
              <span className="font-serif italic font-normal">
                {highlightsData.aboutHeadingItalic}
              </span>
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-xl">
              {highlightsData.aboutBio}
            </p>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-2.5 text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Printable Resume / CV</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/30 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" />
                    <span>{personalData.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 dark:border-white/10 px-4 py-2.5 text-xs text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <span>Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>

          {/* Interactive Lanyard ID Pass */}
          <Reveal delay={120} className="lg:col-span-5 flex flex-col items-center">
            <div className="flex flex-col items-center">
              <div className="h-12 w-7 rounded-t-sm bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 border-x border-white/10 shadow-inner" />
              <div className="-mt-1 h-4 w-4 rounded-full border-2 border-zinc-400 bg-zinc-950 z-10" />
            </div>

            <button
              type="button"
              onClick={() => setPassFlipped((f) => !f)}
              aria-label="Flip developer pass"
              className="perspective-1000 -mt-1.5 w-[260px] h-[360px] cursor-pointer focus:outline-none group transition-transform duration-500 hover:rotate-1"
            >
              <div
                className={`relative h-full w-full preserve-3d transition-transform duration-700 ${
                  passFlipped ? "rotate-y-180" : ""
                }`}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 rounded-2xl border border-white/15 bg-[#0D0D11] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col justify-between text-left overflow-hidden">
                  <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
                    <span>AI ENGINEER</span>
                    <span>RUPP · '26</span>
                  </div>

                  <div className="my-2 overflow-hidden rounded-xl border border-white/10 h-48 bg-zinc-900">
                    <Picture
                      src={personalData.profilePhoto}
                      sizes="226px"
                      alt={personalData.name}
                      className="h-full w-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <div>
                    <p className="font-serif italic text-2xl text-white leading-tight">
                      {personalData.name}
                    </p>
                    <p className="mt-1 font-mono text-[12px] uppercase tracking-wider text-zinc-400">
                      GDCE Intern · GPA 3.93
                    </p>
                    <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[12px] text-zinc-400">
                      <span>PHNOM PENH, KH</span>
                      <span className="inline-flex items-center gap-1 text-zinc-300">
                        <RotateCw className="h-2.5 w-2.5" />
                        FLIP
                      </span>
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl border border-white/15 bg-[#0B0B0E] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col items-center justify-between text-center">
                  <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-zinc-400">
                    VERIFIED ACCESS PASS
                  </span>

                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                    <svg
                      viewBox="0 0 64 64"
                      className="h-16 w-16 text-white"
                      fill="currentColor"
                    >
                      <path d="M32 6L37.5 26.5L58 32L37.5 37.5L32 58L26.5 37.5L6 32L26.5 26.5L32 6Z" />
                    </svg>
                  </div>

                  <div className="space-y-1">
                    <p className="font-mono text-xs text-white">
                      {personalData.handle}
                    </p>
                    <p className="font-mono text-[12px] text-zinc-400">
                      KHMER / ENGLISH AI · RAG · VISION
                    </p>
                  </div>
                </div>
              </div>
            </button>

            <p className="mt-4 font-mono text-[12px] tracking-wider text-zinc-600 dark:text-zinc-400">
              Click pass to flip · {personalData.handle}
            </p>
          </Reveal>
        </div>

        {/* 4 Highlight Stat Cards (Screenshot 7) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-20">
          {highlightsData.stats.map((stat, idx) => (
            <Reveal key={stat.index} delay={idx * 65} distance={12}>
              <div className="group h-full rounded-2xl surface-card-hover p-4 sm:p-6 flex flex-col justify-between min-h-[210px]">
                <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-400">
                  <span>{stat.index}</span>
                  {idx === 1 && (
                    <span className="text-zinc-600 dark:text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ↵ Active
                    </span>
                  )}
                </div>

                <div className="my-5">
                  <p className="font-serif italic text-4xl sm:text-5xl text-zinc-950 dark:text-white leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {stat.title}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>

                <div className="h-[2px] w-8 rounded-full bg-zinc-400/50 dark:bg-white/25 group-hover:w-14 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-all duration-300" />
              </div>
            </Reveal>
          ))}
        </div>

        <AboutTabs
          panels={{
            skills: (
              <SkillsSection
                onSelectProject={onSelectProject}
                onSelectTech={onSelectTech}
                onOpenInquiry={onOpenInquiry}
              />
            ),
            credentials: <CredentialsSection />,
            principles: <Principles />,
          }}
        />
      </div>
    </section>
  );
}
