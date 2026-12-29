import React, { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { techStackData, projectsData } from "../data/content";
import Dialog from "./Dialog";
import { Reveal } from "./Motion";
import { TechIcon } from "./TechIcons";

const INITIAL_COUNT = 6;
const DISCIPLINES = [
  "Core Stack",
  "AI & NLP",
  "Backend & Data",
  "Vision & Analytics",
  "All Tools",
];

export function TechModal({ tech, onClose, onNavigateTech, onOpenProject }) {
  if (!tech) return null;

  const currentIdx = techStackData.findIndex((t) => t.id === tech.id);
  const linkedProjects = projectsData.filter((p) =>
    tech.projectIds.includes(p.id)
  );

  const handlePrev = () => {
    const prevIdx =
      (currentIdx - 1 + techStackData.length) % techStackData.length;
    onNavigateTech(techStackData[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % techStackData.length;
    onNavigateTech(techStackData[nextIdx]);
  };

  return (
    <Dialog
      label={tech.name}
      onClose={onClose}
      backdropClassName="z-[75] items-center bg-black/80 p-4"
      className="w-full max-w-xl rounded-3xl border border-white/12 bg-[#111114] p-6 sm:p-8 text-zinc-100 shadow-2xl"
    >
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
              <TechIcon id={tech.id} className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                {tech.category}
              </p>
              <p className="text-xs text-zinc-400">{tech.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous technology"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next technology"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close technology modal"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Title & Summary */}
        <div className="mt-6 space-y-2.5">
          <h3 className="font-serif italic text-3xl sm:text-4xl text-white">
            {tech.name}
          </h3>
          <p className="text-sm leading-relaxed text-zinc-400">
            {tech.summary}
          </p>
        </div>

        {/* Verified Projects */}
        <div className="mt-7 pt-5 border-t border-white/[0.08]">
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
            VERIFIED PROJECTS USING {tech.name.toUpperCase()} ({linkedProjects.length})
          </p>

          <div className="mt-3 space-y-2">
            {linkedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProject(project);
                }}
                className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left hover:border-white/25 hover:bg-white/[0.05] transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[12px] text-zinc-400">
                    {project.index} · {project.year} · {project.categoryTag}
                  </p>
                  <p className="mt-0.5 font-serif italic text-lg text-white truncate">
                    {project.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-white transition-colors" />
              </button>
            ))}
          </div>
        </div>
    </Dialog>
  );
}

export default function TechStackSection({ onSelectTech }) {
  const [activeDiscipline, setActiveDiscipline] = useState("Core Stack");
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const getCount = (discipline) => {
    if (discipline === "All Tools") return techStackData.length;
    return techStackData.filter((t) => t.disciplines.includes(discipline)).length;
  };

  const matchingTools =
    activeDiscipline === "All Tools"
      ? techStackData
      : techStackData.filter((t) => t.disciplines.includes(activeDiscipline));
  const visibleTools = showAll
    ? matchingTools
    : matchingTools.slice(0, INITIAL_COUNT);

  const toggleAll = () => {
    // Collapsing removes rows above the button, so return to the top.
    if (showAll) sectionRef.current.scrollIntoView();
    setShowAll(!showAll);
  };

  return (
    <div ref={sectionRef} id="tech-stack" className="pt-16 sm:pt-20 scroll-mt-12">
      {/* Content Container */}
      <div>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
              Tools &amp;{" "}
              <span className="font-serif italic font-normal">technologies</span>{" "}
              I build with
            </h3>
          </div>

          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Browse each discipline below and click any technology card to
            inspect architectural context and verified projects right in place.
          </p>
        </Reveal>

        {/* Discipline Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-8">
          {DISCIPLINES.map((discipline) => {
            const active = activeDiscipline === discipline;
            return (
              <button
                key={discipline}
                type="button"
                onClick={() => {
                  setActiveDiscipline(discipline);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "border border-zinc-300 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                }`}
              >
                <span>{discipline}</span>
                <span
                  className={`font-mono text-[12px] ${
                    active ? "opacity-75" : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {String(getCount(discipline)).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Tech Cards */}
        <div
          id="tech-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {visibleTools.map((tech, idx) => (
            <Reveal key={tech.id} delay={Math.min(idx, 5) * 40} distance={10} duration={440}>
              <button
                type="button"
                onClick={() => onSelectTech(tech)}
                className="group w-full h-full rounded-2xl surface-card-hover p-5 text-left flex flex-col justify-between min-h-[172px]"
              >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 group-hover:border-zinc-500 dark:group-hover:border-white/25 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  <TechIcon id={tech.id} className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[12px] text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  Inspect
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                  {tech.category} · {tech.role}
                </p>
                <h4 className="mt-1 font-serif italic text-2xl text-zinc-950 dark:text-white">
                  {tech.name}
                </h4>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {tech.summary}
                </p>
              </div>
              </button>
            </Reveal>
          ))}
        </div>

        {matchingTools.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="tech-grid"
              onClick={toggleAll}
              className="min-h-[44px] rounded-full border border-zinc-400 dark:border-white/25 px-6 text-[15px] font-medium text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 transition-colors"
            >
              {showAll ? "See less" : "See more"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
