import React from "react";
import { X, Download, ExternalLink, Mail, Phone, MapPin } from "lucide-react";
import { personalData, highlightsData, techStackData } from "../data/content";
import Dialog from "./Dialog";

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <Dialog
      label="Resume preview"
      onClose={onClose}
      backdropClassName="z-[80] items-center bg-black/80 p-3 sm:p-6 overflow-y-auto"
      className="relative my-auto w-full max-w-3xl rounded-3xl border border-white/15 bg-[#111114] text-zinc-100 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
    >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4 bg-[#0D0D10]">
          <div>
            <h3 className="font-serif italic text-2xl sm:text-3xl text-white leading-none">
              {personalData.name}
            </h3>
            <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
              AI Engineering · {personalData.degree} · GPA {personalData.gpa}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personalData.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-zinc-950 px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save PDF</span>
            </a>
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200 hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Structured CV Preview */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm">
          {/* Contact Meta */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-white/[0.08] pb-4 font-mono text-[12px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
              {personalData.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-zinc-400" />
              {personalData.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-zinc-400" />
              {personalData.phone}
            </span>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
              PROFESSIONAL SUMMARY
            </p>
            <p className="text-zinc-300 leading-relaxed">
              {highlightsData.resumeSummary}
            </p>
          </div>

          {/* Experience & Education */}
          <div className="space-y-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
              EXPERIENCE &amp; ACADEMIC HIGHLIGHTS
            </p>
            <div className="space-y-4">
              {highlightsData.timeline.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-medium text-white">
                      {item.role} —{" "}
                      <span className="text-zinc-400 font-normal">
                        {item.organization}
                      </span>
                    </h4>
                    <span className="font-mono text-[12px] text-zinc-400">
                      {item.date}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-zinc-400 list-disc pl-4">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Core Stack */}
          <div className="space-y-2.5">
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
              CORE TECHNICAL STACK
            </p>
            <div className="flex flex-wrap gap-1.5">
              {techStackData.map((t) => (
                <span
                  key={t.id}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[12px] text-zinc-300"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
    </Dialog>
  );
}
