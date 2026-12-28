import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { personalData } from '../data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="bg-[#161815] text-[#F1F1E7]">
      <div className="manna-container py-20 sm:py-28 space-y-10">
        <div className="manna-eyebrow text-[#94948D]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#94948D]" />
          <span>Get In Touch</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] max-w-3xl">
          Looking for an AI Engineer who ships reliable systems?
        </h2>

        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${personalData.email}`}
              className="manna-btn-light py-2 pl-5 pr-2 text-sm"
            >
              <span>{personalData.email}</span>
              <span className="w-8 h-8 bg-[#161815] text-[#F1F1E7] inline-flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-[#3C3E3B] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#F1F1E7] hover:border-[#F1F1E7] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="font-mono text-[11px] uppercase tracking-widest text-[#94948D] flex flex-wrap gap-x-6 gap-y-2">
            <span>• JUNIOR AI / ML ROLES</span>
            <span>• RESEARCH COLLABORATIONS</span>
            <span>• {personalData.phone}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
