import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { experienceEducationData } from '../data/content';

export default function Experience() {
  const [expIdx, setExpIdx] = useState(0);
  const experiences = experienceEducationData.experience;
  const current = experiences[expIdx];

  const handlePrev = () =>
    setExpIdx((i) => (i === 0 ? experiences.length - 1 : i - 1));
  const handleNext = () =>
    setExpIdx((i) => (i === experiences.length - 1 ? 0 : i + 1));

  return (
    <section id="experience" className="bg-[#161815] text-[#F1F1E7]">
      <div className="manna-container py-20 sm:py-28 space-y-16 sm:space-y-20">
        {/* Top 2-Column Split (Manna's Process + Rotating Testimonial Layout) */}
        <div className="grid grid-cols-12 gap-12 lg:gap-16">
          {/* Left Heading */}
          <div className="col-span-12 lg:col-span-5 space-y-5">
            <div className="manna-eyebrow text-[#94948D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#94948D]" />
              <span>Experience &amp; Milestones</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              How I apply engineering in the field.
            </h2>

            <p className="text-sm sm:text-base text-[#94948D] leading-relaxed">
              Customs AI systems at GDCE, national computer vision competitions,
              and volunteer teaching.
            </p>
          </div>

          {/* Right Interactive Appointment Slider */}
          <div className="col-span-12 lg:col-span-7 lg:border-l lg:border-[#3C3E3B] lg:pl-12 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#3C3E3B]">
                <div className="manna-eyebrow text-[#94948D]">
                  <span>
                    ROLE 0{expIdx + 1} / 0{experiences.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous role"
                    className="w-9 h-9 border border-[#3C3E3B] text-[#F1F1E7] inline-flex items-center justify-center hover:border-[#F1F1E7] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next role"
                    className="w-9 h-9 border border-[#3C3E3B] text-[#F1F1E7] inline-flex items-center justify-center hover:border-[#F1F1E7] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-xs uppercase tracking-wider text-[#94948D]">
                  {current.dateRange} · {current.location}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F1F1E7]">
                  {current.title}, {current.company}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#C8C8BE] leading-relaxed">
                {current.description}
              </p>

              <ul className="space-y-2 pt-1">
                {current.achievements.map((ach, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-[#94948D] leading-relaxed"
                  >
                    <span className="font-mono text-[11px] text-[#F1F1E7] mt-0.5">
                      •
                    </span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="font-mono text-[11px] uppercase tracking-wider text-[#94948D] pt-4 border-t border-[#3C3E3B]">
              {current.tags.join(' / ')}
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Horizontal Education Grid (Manna's 01 / 02 / 03 Process Steps) */}
        <div className="space-y-6">
          <div className="manna-eyebrow text-[#94948D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#94948D]" />
            <span>Academic Foundation</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experienceEducationData.education.map((edu, idx) => (
              <div
                key={edu.id}
                className="pt-6 border-t border-[#3C3E3B] space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#94948D]">
                  <span>0{idx + 1}.</span>
                  <span>{edu.dateRange}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#F1F1E7] leading-snug">
                  {edu.title}
                </h3>
                <div className="text-xs font-mono uppercase tracking-wider text-[#94948D]">
                  {edu.company}
                </div>
                <p className="text-sm text-[#94948D] leading-relaxed">
                  {edu.achievements[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
