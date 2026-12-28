import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Check,
  FileText,
} from "lucide-react";
import { personalData } from "../data/content";
import { Reveal, BeamDivider } from "./Motion";

export default function ConnectSection({ onOpenInquiry, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="connect" className="relative pt-16 pb-24">
      {/* Section Beam 04 · CONNECT */}
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8 mb-16">
        <BeamDivider label="04 · CONNECT" />
      </div>

      {/* Kinetic Editorial Banner (Screenshot 11 bottom) */}
      <div className="overflow-hidden border-y border-zinc-200 dark:border-white/[0.08] py-5 mb-20">
        <div className="marquee-track flex items-center gap-10">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="font-serif text-5xl sm:text-7xl tracking-tight text-zinc-950 dark:text-white whitespace-nowrap"
            >
              BUILDING PRACTICAL AI · PHNOM PENH · KHMER &amp; ENGLISH SYSTEMS ·
            </span>
          ))}
        </div>
      </div>

      {/* Contact & Footer Card */}
      <Reveal className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div className="rounded-3xl surface-card p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow-mono">LET&apos;S BUILD SOMETHING USEFUL</p>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
                Open to AI Engineering roles,{" "}
                <span className="font-serif italic font-normal">
                  research &amp; collaborations
                </span>
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed">
                Reach out if you are building multilingual AI, RAG platforms,
                edge vision systems, or reliable Python backends.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-6 py-2.5 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="h-4 w-4" />
                  <span>Start a Conversation</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/15 px-5 py-2.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/35 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied!
                    </>
                  ) : (
                    personalData.email
                  )}
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/15 px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume / CV</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-white/[0.08] pt-6 lg:pt-0 lg:pl-8 font-mono text-xs">
              <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-4 w-4 shrink-0 text-zinc-600 dark:text-zinc-400" />
                <span>{personalData.location}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                <Phone className="h-4 w-4 shrink-0 text-zinc-600 dark:text-zinc-400" />
                <span>{personalData.phone}</span>
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                {personalData.socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-300 dark:border-white/10 px-3.5 py-1.5 text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/30 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
            <span>© {new Date().getFullYear()} {personalData.name}. All rights reserved.</span>
            <span>{personalData.university} · GPA {personalData.gpa}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
