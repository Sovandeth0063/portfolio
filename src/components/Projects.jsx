import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { featuredProjectsData } from '../data/content';

export default function Projects({ onSeeMore }) {
  const [lightbox, setLightbox] = useState(null);
  const featured = featuredProjectsData.projects.filter((p) => p.featured);

  return (
    <section id="projects" className="bg-[#F1F1E7] text-[#161815]">
      <div className="manna-container py-20 sm:py-28">
        {/* Section Header */}
        <div className="pb-6 border-b border-[#D5D4C2] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="manna-eyebrow text-[#70726B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#70726B]" />
              <span>Selected Systems</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#161815]">
              {featuredProjectsData.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onSeeMore}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#161815] underline underline-offset-4 hover:text-[#5C5E58] transition-colors self-start sm:self-end"
          >
            <span>All {featuredProjectsData.projects.length} Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Vertically Stacked 60/40 Case Study Rows */}
        <div className="divide-y divide-[#D5D4C2]">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className="py-14 sm:py-20 grid grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              {/* Left 60% Visual / Architecture Frame */}
              <div className="col-span-12 lg:col-span-7">
                {project.thumbnail ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ src: project.thumbnail, title: project.title })
                    }
                    className="relative block w-full aspect-[16/10] bg-[#E7E7DB] border border-[#D5D4C2] overflow-hidden group text-left"
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-[#F1F1E7] text-[#161815] inline-flex items-center justify-center border border-[#D5D4C2] opacity-90 group-hover:bg-[#161815] group-hover:text-[#F1F1E7] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <div
                    className={`w-full aspect-[16/10] p-7 sm:p-10 flex flex-col justify-between border ${
                      idx % 2 === 1
                        ? 'bg-[#161815] text-[#F1F1E7] border-[#3C3E3B]'
                        : 'bg-[#E7E7DB] text-[#161815] border-[#D5D4C2]'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-widest ${
                        idx % 2 === 1 ? 'text-[#94948D]' : 'text-[#70726B]'
                      }`}
                    >
                      <span>{project.category}</span>
                      <span>SYS 0{idx + 1} / 0{featured.length}</span>
                    </div>

                    <div className="space-y-4 my-auto py-4">
                      <div className="text-lg sm:text-xl font-medium leading-snug">
                        {project.thumbnailPlaceholder}
                      </div>
                      {project.howItWorks && project.howItWorks.length > 0 && (
                        <ol className="space-y-2 pt-2">
                          {project.howItWorks.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className={`flex items-baseline gap-3 text-xs sm:text-sm ${
                                idx % 2 === 1 ? 'text-[#C8C8BE]' : 'text-[#5C5E58]'
                              }`}
                            >
                              <span className="font-mono text-[11px] opacity-60">
                                0{sIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>

                    <div
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        idx % 2 === 1 ? 'text-[#94948D]' : 'text-[#70726B]'
                      }`}
                    >
                      {project.tags.slice(0, 4).join(' / ')}
                    </div>
                  </div>
                )}
              </div>

              {/* Right 40% Structured Metadata */}
              <div className="col-span-12 lg:col-span-5 space-y-5">
                <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-3 py-1 bg-[#D5D4C2] text-[#161815]">
                  SYS 0{idx + 1}/0{featured.length}
                </span>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#161815] leading-tight">
                  {project.title}
                </h3>

                <div className="font-mono text-[11px] uppercase tracking-wider text-[#70726B] pb-4 border-b border-[#D5D4C2]">
                  {project.tags.join(' / ')}
                </div>

                <p className="text-sm sm:text-[15px] text-[#5C5E58] leading-relaxed">
                  {project.description}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="pt-4 border-t border-[#D5D4C2] space-y-1.5">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#70726B]">
                      RESULT
                    </div>
                    <div className="space-y-1">
                      {project.metrics.map((metric, mIdx) => (
                        <div
                          key={mIdx}
                          className="text-sm font-medium text-[#161815] leading-snug"
                        >
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium text-[#161815]">
                  {project.slideUrl && (
                    <a
                      href={project.slideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#5C5E58] transition-colors"
                    >
                      <span>View Slides</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#5C5E58] transition-colors"
                  >
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#161815]/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#F1F1E7] border border-[#D5D4C2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D5D4C2]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#161815] truncate">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="p-1 text-[#161815] hover:opacity-70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[#E7E7DB]">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
