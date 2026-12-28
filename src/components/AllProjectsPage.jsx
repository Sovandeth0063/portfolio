import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { featuredProjectsData } from '../data/content';

export default function AllProjectsPage({ onBack }) {
  const [filter, setFilter] = useState('All');
  const categories = [
    'All',
    ...Array.from(new Set(featuredProjectsData.projects.map((p) => p.category))),
  ];

  const projects =
    filter === 'All'
      ? featuredProjectsData.projects
      : featuredProjectsData.projects.filter((p) => p.category === filter);

  return (
    <div className="flex-grow bg-[#F1F1E7] text-[#161815]">
      <header className="border-b border-[#D5D4C2] bg-[#F1F1E7] sticky top-0 z-30">
        <div className="manna-container h-[72px] flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#161815] hover:text-[#5C5E58] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <span className="font-mono text-xs uppercase tracking-widest text-[#70726B]">
            Archive · {featuredProjectsData.projects.length} Systems
          </span>
        </div>
      </header>

      <div className="manna-container py-14 sm:py-20 space-y-10">
        <div className="space-y-4">
          <div className="manna-eyebrow text-[#70726B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#70726B]" />
            <span>Complete Index</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            All Engineering &amp; ML Projects.
          </h1>

          {/* Category Filter Strip */}
          <div className="flex flex-wrap gap-2 pt-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                  filter === cat
                    ? 'bg-[#161815] text-[#F1F1E7] border-[#161815]'
                    : 'bg-transparent text-[#5C5E58] border-[#D5D4C2] hover:border-[#161815] hover:text-[#161815]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline List */}
        <div className="divide-y divide-[#D5D4C2] border-t border-b border-[#D5D4C2]">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="py-8 grid grid-cols-12 gap-6 items-start"
            >
              <div className="col-span-12 md:col-span-3 space-y-1.5">
                <span className="font-mono text-xs text-[#70726B]">
                  0{idx + 1} / {project.category}
                </span>
                {project.featured && (
                  <div>
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 bg-[#D5D4C2] text-[#161815]">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-6 space-y-2.5">
                <h2 className="text-xl sm:text-2xl font-semibold text-[#161815]">
                  {project.title}
                </h2>
                <p className="text-sm text-[#5C5E58] leading-relaxed">
                  {project.description}
                </p>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#70726B] pt-1">
                  {project.tags.join(' / ')}
                </div>
              </div>

              <div className="col-span-12 md:col-span-3 md:text-right flex md:flex-col md:items-end gap-4 text-sm font-medium">
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#5C5E58]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                {project.slideUrl && (
                  <a
                    href={project.slideUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#5C5E58]"
                  >
                    <span>Slides</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
