import React, { useRef, useState } from "react";
import { competitionsData, projectsData } from "../data/content";
import PhotoStack from "./PhotoStack";
import { BeamDivider, Reveal } from "./Motion";

const INITIAL_COUNT = 4;

const LINK =
  "inline-flex min-h-[44px] items-center text-sm font-medium text-zinc-950 dark:text-white underline decoration-zinc-400/60 dark:decoration-white/25 underline-offset-4 hover:decoration-current transition-colors";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "competition", label: "Competitions" },
  { id: "graduation", label: "Graduations" },
  { id: "community", label: "Community" },
];

function Links({ item, onSelectProject }) {
  const project = projectsData.find((p) => p.id === item.projectId);
  return (
    <>
      {item.certificate && (
        <a
          href={item.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          Certificate<span className="sr-only"> for {item.name}</span>
        </a>
      )}
      {project && (
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className={LINK}
        >
          See the project<span className="sr-only"> for {item.name}</span>
        </button>
      )}
    </>
  );
}

/** Competitions & achievements with photo stacks alternate sides; the rest follow as a short list. */
export default function CompetitionsSection({ onSelectProject }) {
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const allFeatured = competitionsData.filter((item) => item.photos);
  const featured =
    filter === "all"
      ? allFeatured
      : allFeatured.filter((item) => item.category === filter);
  const shown = showAll ? featured : featured.slice(0, INITIAL_COUNT);
  const others = competitionsData.filter((item) => !item.photos);

  const countFor = (id) =>
    id === "all"
      ? allFeatured.length
      : allFeatured.filter((item) => item.category === id).length;

  const toggleAll = () => {
    if (showAll) sectionRef.current?.scrollIntoView();
    setShowAll(!showAll);
  };

  return (
    <section
      ref={sectionRef}
      id="competitions"
      className="relative overflow-x-clip py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-[1140px]">
        <BeamDivider label="04 · ACHIEVEMENTS" className="mb-16" />

        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.06]">
            Competitions{" "}
            <span className="font-serif italic font-normal">
              &amp; achievements
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setShowAll(false);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "border border-zinc-300 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[12px] opacity-75">
                    {String(countFor(tab.id)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="achievements-list" className="mt-14 space-y-20 lg:space-y-24">
          {shown.map((item, idx) => (
            <Reveal key={`${filter}-${item.id}`}>
              <article className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
                <div className={idx % 2 ? "lg:order-last" : undefined}>
                  <PhotoStack photos={item.photos} label={item.name} />
                </div>

                <div className="lg:pt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-2xl font-medium leading-snug tracking-tight text-zinc-950 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.date}
                    </p>
                  </div>
                  <p className="mt-2 text-[15px] font-medium text-zinc-800 dark:text-zinc-200">
                    {item.organizer}
                  </p>
                  <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <strong className="font-medium text-zinc-950 dark:text-white">
                      {item.result}.
                    </strong>{" "}
                    {item.detail}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-6">
                    <Links item={item} onSelectProject={onSelectProject} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {featured.length > INITIAL_COUNT && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="achievements-list"
              onClick={toggleAll}
              className="min-h-[44px] rounded-full border border-zinc-400 dark:border-white/25 px-6 text-[15px] font-medium text-zinc-950 dark:text-white hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 transition-colors"
            >
              {showAll ? "See less" : "See more"}
            </button>
          </div>
        )}

        {(filter === "all" || filter === "competition") && (
          <>
            <h3 className="mt-24 text-2xl font-light tracking-tight text-zinc-950 dark:text-white">
              More competitions
            </h3>
            <ul className="mt-6 divide-y divide-zinc-200 dark:divide-white/10 border-y border-zinc-200 dark:border-white/10">
              {others.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <p className="font-medium text-zinc-950 dark:text-white sm:col-span-3">
                    {item.result}
                  </p>
                  <div className="sm:col-span-6">
                    <h4 className="text-zinc-950 dark:text-white">{item.name}</h4>
                    {item.detail && (
                      <p className="mt-0.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.detail}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-5 sm:col-span-3 sm:justify-end">
                    {item.date && (
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">
                        {item.date}
                      </span>
                    )}
                    <Links item={item} onSelectProject={onSelectProject} />
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
