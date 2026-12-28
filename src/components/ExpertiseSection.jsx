import React, { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { expertiseData, projectsData } from "../data/content";
import Picture from "./Picture";
import { Reveal } from "./Motion";

export default function ExpertiseSection({ onSelectProject, onOpenInquiry }) {
  const [openId, setOpenId] = useState(expertiseData[0].id);

  return (
    <div id="expertise">
      <div>
        {/* Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
              How I bring{" "}
              <span className="font-serif italic font-normal">ideas</span> to
              life
            </h3>
          </div>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-500 dark:hover:border-white/35 transition-colors"
          >
            <span>Discuss a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </Reveal>

        {/* Accordion List with Hover Marquee Overlay on Collapsed Rows (Frame #11) */}
        <div className="divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
          {expertiseData.map((item) => {
            const isOpen = openId === item.id;
            const proofProject = projectsData.find(
              (p) => p.id === item.featuredProjectId
            );

            return (
              <div key={item.id} className="relative py-6 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group relative flex w-full items-center justify-between gap-4 text-left overflow-hidden rounded-xl py-2 px-2 -mx-2"
                >
                  {/* Default Row Content */}
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      {item.index}
                    </span>
                    <h4
                      className={`text-2xl sm:text-3xl font-light tracking-tight transition-colors ${
                        isOpen
                          ? "text-zinc-950 dark:text-white"
                          : "text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {item.titlePlain}{" "}
                      <span className="font-serif italic font-normal">
                        {item.titleItalic}
                      </span>
                    </h4>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                      {item.shortTags}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white"
                          : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  {/* Inverted Hover Marquee Ribbon — appears directly over collapsed row on hover */}
                  {!isOpen && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center overflow-hidden rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                    >
                      <div className="marquee-track-fast flex items-center gap-8">
                        {[0, 1, 2, 3].map((dup) => (
                          <div
                            key={dup}
                            className="flex items-center gap-4 text-xl sm:text-2xl font-light tracking-tight whitespace-nowrap"
                          >
                            <span className="font-mono text-xs opacity-60">
                              {item.index} ·
                            </span>
                            <span>
                              {item.titlePlain}{" "}
                              <span className="font-serif italic text-2xl sm:text-3xl">
                                {item.titleItalic}
                              </span>
                            </span>
                            {proofProject?.thumbnail ? (
                              <Picture
                                src={proofProject.thumbnail}
                                sizes="80px"
                                alt=""
                                className="h-8 w-12 rounded-md object-cover border border-black/15"
                              />
                            ) : (
                              <span className="inline-flex h-7 items-center rounded-md bg-white/15 dark:bg-black/10 px-2 font-mono text-[12px] uppercase tracking-wider">
                                {proofProject?.categoryTag || "PROOF"}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </button>

                <div className={`accordion-grid ${isOpen ? "is-open" : ""}`}>
                  <div className="accordion-inner">
                    <div className="mt-6 pl-0 sm:pl-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Description & Deliverables */}
                      <div className="lg:col-span-7 space-y-5">
                        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {item.description}
                        </p>

                        <div>
                          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-400 mb-3">
                            Core Deliverables
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                            {item.deliverables.map((deliv, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                                <span>{deliv}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Featured Proof Card */}
                      {proofProject && (
                        <div className="lg:col-span-5">
                          <button
                            type="button"
                            onClick={() => onSelectProject(proofProject)}
                            className="group flex w-full items-center gap-4 rounded-2xl border border-zinc-300 dark:border-white/12 bg-zinc-100/80 dark:bg-[#141418] p-4 text-left hover:border-zinc-500 dark:hover:border-white/30 transition-colors"
                          >
                            <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-950 flex items-center justify-center">
                              {proofProject.thumbnail ? (
                                <Picture
                                  src={proofProject.thumbnail}
                                  sizes="80px"
                                  alt={proofProject.title}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span className="font-mono text-xs text-zinc-400">
                                  {proofProject.index}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                                Featured Proof · {proofProject.year}
                              </p>
                              <p className="mt-0.5 font-serif italic text-xl text-zinc-950 dark:text-white truncate">
                                {proofProject.title}
                              </p>
                              <p className="mt-1 inline-flex items-center gap-1 font-mono text-[12px] text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                                Inspect Case Study &amp; Stack
                                <ArrowUpRight className="h-3 w-3" />
                              </p>
                            </div>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
