import React from "react";
import { highlightsData } from "../data/content";
import Principles from "./Principles";
import AboutTabs from "./AboutTabs";
import SkillsSection from "./SkillsSection";
import CredentialsSection from "./CredentialsSection";
import { Reveal, BeamDivider } from "./Motion";

export default function HighlightsSection({
  onOpenInquiry,
  onSelectProject,
  onSelectTech,
}) {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-[1140px]">
        {/* Section Beam Divider */}
        <BeamDivider label="01 · ABOUT" className="mb-16" />

        {/* Editorial Story + 2x2 Highlight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="eyebrow-mono">BACKGROUND</p>
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.06]">
              {highlightsData.aboutHeadingPlain}{" "}
              <span className="font-serif italic font-normal">
                {highlightsData.aboutHeadingItalic}
              </span>
            </h2>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {highlightsData.aboutBio}
            </p>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {highlightsData.stats.map((stat, idx) => (
              <Reveal key={stat.index} delay={idx * 65} distance={12}>
                <div className="group h-full rounded-2xl surface-card-hover p-4 sm:p-5 flex flex-col justify-between min-h-[176px]">
                  <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-400">
                    <span>{stat.index}</span>
                  </div>

                  <div className="my-4">
                    <p className="font-serif italic text-3xl sm:text-4xl text-zinc-950 dark:text-white leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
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
