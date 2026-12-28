import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { technicalSkillsData } from '../data/content';

export default function Skills() {
  const [activeIdx, setActiveIdx] = useState(0);
  const categories = technicalSkillsData.categories;
  const active = categories[activeIdx];

  return (
    <section id="skills" className="bg-[#D5D4C2] text-[#161815]">
      <div className="manna-container py-20 sm:py-28 space-y-10">
        {/* Eyebrow + Hairline */}
        <div className="pb-5 border-b border-[#B9B8A5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="manna-eyebrow text-[#5C5E58]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5C5E58]" />
              <span>Core Engineering Stack</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#161815]">
              What I build with.
            </h2>
          </div>

          <p className="text-sm text-[#5C5E58] max-w-md">
            {technicalSkillsData.subtitle}
          </p>
        </div>

        {/* Manna's 50/50 Interactive Services Switcher */}
        <div className="grid grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Clickable Pillar Triggers */}
          <div className="col-span-12 lg:col-span-6 divide-y divide-[#B9B8A5] border-b border-[#B9B8A5]">
            {categories.map((cat, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full py-6 flex items-center justify-between gap-4 text-left transition-colors ${
                    isSelected
                      ? 'text-[#161815]'
                      : 'text-[#70726B] hover:text-[#161815]'
                  }`}
                >
                  <span className="text-xl sm:text-2xl font-semibold tracking-tight">
                    {cat.title}
                  </span>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                      isSelected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="col-span-12 lg:col-span-6 bg-[#F1F1E7] p-7 sm:p-10 space-y-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#70726B]">
              PILLAR 0{activeIdx + 1} / 0{categories.length}
            </div>

            <h3 className="text-2xl font-semibold text-[#161815]">
              {active.title}
            </h3>

            <div className="divide-y divide-[#D5D4C2] border-t border-b border-[#D5D4C2]">
              {active.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <span className="text-sm sm:text-base font-medium text-[#161815]">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#70726B]">
                    {skill.percentage >= 90 ? 'Production' : 'Proficient'}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-2">
              {technicalSkillsData.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-semibold text-[#161815]">
                    {stat.number}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#70726B] mt-1">
                    {stat.label.split('(')[0].trim()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
