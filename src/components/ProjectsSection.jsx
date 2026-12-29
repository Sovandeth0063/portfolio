import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  X,
  Code2,
  BookOpen,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projectsData } from "../data/content";
import Dialog from "./Dialog";
import Picture from "./Picture";
import { Reveal } from "./Motion";

const INITIAL_COUNT = 6;
const FILTERS = ["All", "AI & RAG", "Computer Vision", "Systems & BI"];

function ProjectVisual({ project }) {
  return (
    <div className="aspect-video w-full overflow-hidden bg-zinc-950">
      <Picture
        src={project.thumbnail}
        sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
        alt={project.thumbnailAlt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
      />
    </div>
  );
}

export function ProjectModal({ project, onClose }) {
  const [tab, setTab] = useState("case-study");
  const [slide, setSlide] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const slides = [
    { id: "01 · Overview", title: "What It Does" },
    { id: "02 · Workflow", title: "Architecture & Pipeline Flow" },
    { id: "03 · Outcomes", title: "Verified Metrics & Impact" },
  ];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog
      label={project.title}
      onClose={onClose}
      backdropClassName="z-[75] items-center bg-black/80 p-3 sm:p-6 overflow-y-auto"
      className="relative my-auto w-full max-w-4xl rounded-3xl border border-white/12 bg-[#111114] text-zinc-100 shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden max-h-[92vh] flex flex-col"
    >
        {/* Header */}
        <div className="p-5 sm:p-7 pb-4 border-b border-white/[0.08]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                {project.index} · {project.categoryTag} · {project.year}
              </p>
              <h3 className="mt-1 font-serif italic text-3xl sm:text-4xl text-white">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:border-white/25 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Action Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("case-study")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === "case-study"
                  ? "bg-white text-zinc-950"
                  : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08]"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Case Study
            </button>
            <button
              type="button"
              onClick={() => setTab("architecture")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === "architecture"
                  ? "bg-white text-zinc-950"
                  : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08]"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Architecture & Stack
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </>
              )}
            </button>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/15 transition-colors"
              >
                <span>{project.demoLabel || "Live Demo"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                project.demoUrl ? "" : "ml-auto"
              } inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/15 transition-colors`}
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
          {tab === "case-study" ? (
            <>
              {/* Visual Frame Carousel */}
              <div className="rounded-2xl border border-white/10 bg-[#09090B] overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[12px] uppercase tracking-widest text-zinc-400">
                  <span>
                    0{slide + 1} / 0{slides.length} · {slides[slide].title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlide((s) => (s - 1 + slides.length) % slides.length)
                      }
                      className="inline-flex items-center justify-center rounded-full border border-white/10 p-1.5 hover:bg-white/10"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlide((s) => (s + 1) % slides.length)}
                      className="inline-flex items-center justify-center rounded-full border border-white/10 p-1.5 hover:bg-white/10"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="min-h-[16rem] sm:min-h-[18rem]">
                  {slide === 0 && <ProjectVisual project={project} />}
                  {slide === 1 && (
                    <div className="flex min-h-[16rem] sm:min-h-[18rem] flex-col justify-center p-6 sm:p-8 space-y-3 bg-[#0C0C0F]">
                      <p className="font-mono text-[12px] uppercase tracking-widest text-zinc-400">
                        SYSTEM PIPELINE FLOW
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.architecture.map((step, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                          >
                            <span className="font-mono text-[12px] text-zinc-400">
                              STEP 0{idx + 1}
                            </span>
                            <p className="mt-1 text-sm text-zinc-200 leading-relaxed">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {slide === 2 && (
                    <div className="flex min-h-[16rem] sm:min-h-[18rem] flex-col justify-center p-6 sm:p-8 space-y-3 bg-[#0C0C0F]">
                      <p className="font-mono text-[12px] uppercase tracking-widest text-zinc-400">
                        VERIFIED OUTCOMES & BENCHMARKS
                      </p>
                      <div className="space-y-2.5">
                        {project.metrics.map((metric, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                          >
                            <span className="font-mono text-xs text-zinc-400">
                              0{idx + 1}
                            </span>
                            <p className="text-sm text-zinc-200">{metric}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Slide Selector Strip */}
                <div className="grid grid-cols-3 border-t border-white/[0.06] bg-black/40">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlide(idx)}
                      className={`px-3 py-2.5 text-left font-mono text-[12px] uppercase tracking-wider transition-colors ${
                        slide === idx
                          ? "bg-white/[0.08] text-white"
                          : "text-zinc-400 hover:text-zinc-300"
                      }`}
                    >
                      {s.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <div className="space-y-2">
                  <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                    THE CHALLENGE
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.challenge}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                    THE SOLUTION
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.solution}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                  ARCHITECTURAL PIPELINE
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.architecture.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 text-sm text-zinc-200"
                    >
                      <span className="font-mono text-xs text-zinc-400">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                  TECHNOLOGIES USED
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
    </Dialog>
  );
}

/** A real repository or page, not just the GitHub profile. */
const hasOwnRepo = (url) => new URL(url).pathname.split("/").filter(Boolean).length > 1;

function ProjectCard({ project, onOpen, delay }) {
  const link =
    "inline-flex min-h-[44px] items-center text-zinc-600 dark:text-zinc-400 underline decoration-zinc-400/60 dark:decoration-white/25 underline-offset-4 hover:text-zinc-950 dark:hover:text-white hover:decoration-current transition-colors";

  return (
    <Reveal as="li" className="group" delay={delay} distance={32} duration={700}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.title}`}
        tabIndex={-1}
        className="block w-full overflow-hidden rounded-md ring-1 ring-black/10 dark:ring-white/10 transition duration-500 ease-out group-hover:shadow-2xl group-hover:ring-black/25 dark:group-hover:ring-white/30 motion-safe:group-hover:-translate-y-1.5"
      >
        <ProjectVisual project={project} />
      </button>

      <div className="mt-4">
        <div>
          <h3 className="text-xl font-medium leading-snug tracking-tight text-zinc-950 dark:text-white text-balance">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {project.status}, {project.year}
          </p>
        </div>

        <div className="mt-2">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Built with {project.tags.slice(0, 4).join(", ")}
          </p>
          <div className="mt-1 flex flex-wrap gap-x-6 text-sm">
            <button
              type="button"
              onClick={onOpen}
              aria-label={`Read more about ${project.title}`}
              className={`${link} font-medium text-zinc-950 dark:text-white`}
            >
              Read more
            </button>
            {hasOwnRepo(project.codeUrl) && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={link}>
                Code<span className="sr-only"> for {project.title}</span>
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {project.demoLabel}
                <span className="sr-only"> for {project.title}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const matching =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  const shown = showAll ? matching : matching.slice(0, INITIAL_COUNT);

  const toggleAll = () => {
    // Collapsing removes rows above the button, so return to the section top.
    if (showAll) sectionRef.current.scrollIntoView();
    setShowAll(!showAll);
  };

  return (
    <section ref={sectionRef} id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <Reveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.04]">
            Projects
          </h2>
          <div className="mt-6">
            <div
              role="group"
              aria-label="Filter projects"
              className="flex flex-wrap gap-x-3.5 sm:gap-x-6"
            >
              {FILTERS.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={filter === name}
                  onClick={() => {
                    setFilter(name);
                    setShowAll(false);
                  }}
                  className={`min-h-[44px] text-sm sm:text-[15px] underline-offset-8 transition-colors ${
                    filter === name
                      ? "text-zinc-950 dark:text-white underline decoration-2"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <ul
          id="project-grid"
          className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((project, idx) => (
            // The filter is in the key so cards animate in again when it changes.
            <ProjectCard
              key={`${filter}-${project.id}`}
              project={project}
              delay={(idx % 3) * 110}
              onOpen={() => onSelectProject(project)}
            />
          ))}
        </ul>

        {matching.length > INITIAL_COUNT && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="project-grid"
              onClick={toggleAll}
              className="min-h-[44px] rounded-full border border-zinc-400 dark:border-white/25 px-6 text-[15px] font-medium text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 transition-colors"
            >
              {showAll ? "See less" : "See more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
