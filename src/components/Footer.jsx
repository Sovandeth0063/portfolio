import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalData } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-[#F1F1E7] text-[#161815] overflow-hidden">
      <div className="manna-container pb-10">
        {/* Oversized Wordmark Flush to Dark Seam (Signature Manna Detail) */}
        <div className="pt-2 pb-10 sm:pb-14 select-none overflow-hidden">
          <div className="text-[13.5vw] lg:text-[156px] font-bold tracking-[-0.04em] leading-[0.84] text-[#161815]">
            SOVANDETH
          </div>
        </div>

        {/* 4-Column Hairline Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-b border-[#D5D4C2] text-sm">
          <div className="space-y-2.5">
            <a href="#" className="block text-[#5C5E58] hover:text-[#161815]">
              Home
            </a>
            <a href="#about" className="block text-[#5C5E58] hover:text-[#161815]">
              About
            </a>
          </div>

          <div className="space-y-2.5">
            <a href="#projects" className="block text-[#5C5E58] hover:text-[#161815]">
              Selected Systems
            </a>
            <a href="#experience" className="block text-[#5C5E58] hover:text-[#161815]">
              Experience
            </a>
          </div>

          <div className="space-y-2.5">
            <a href="#skills" className="block text-[#5C5E58] hover:text-[#161815]">
              Core Stack
            </a>
            <a href="#credentials" className="block text-[#5C5E58] hover:text-[#161815]">
              Credentials
            </a>
          </div>

          <div className="space-y-2.5">
            <a
              href={personalData.socialLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#161815] font-medium hover:text-[#5C5E58]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalData.socialLinks[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#161815] font-medium hover:text-[#5C5E58]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#161815] font-medium hover:text-[#5C5E58]"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Legal / Location Mono Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-[#70726B]">
          <span>Based in Phnom Penh, Cambodia. Open to opportunities worldwide.</span>
          <span>© {new Date().getFullYear()} {personalData.name}</span>
        </div>
      </div>
    </footer>
  );
}
