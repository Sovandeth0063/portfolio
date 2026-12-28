import React, { useState } from "react";
import {
  ShieldCheck,
  LayoutGrid,
  List,
  ArrowUpRight,
  X,
  FileText,
  Trophy,
} from "lucide-react";
import { credentialsData } from "../data/content";
import Dialog from "./Dialog";
import Picture from "./Picture";
import { Reveal } from "./Motion";

export default function CredentialsSection() {
  const [filter, setFilter] = useState("all");
  const [viewMode, setViewMode] = useState("gallery");
  const [selectedCred, setSelectedCred] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === "all"
      ? credentialsData.items
      : credentialsData.items.filter((item) => item.type === filter);

  const certCount = credentialsData.items.filter(
    (i) => i.type === "certificate"
  ).length;
  const awardCount = credentialsData.items.filter(
    (i) => i.type === "award"
  ).length;

  const featuredTop = filtered.slice(0, 2);
  const restGrid = filtered.slice(2, showAll ? undefined : 5);
  const shownCount =
    viewMode === "ledger" ? filtered.length : featuredTop.length + restGrid.length;

  return (
    <div>
      <div>
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
              Verified{" "}
              <span className="font-serif italic font-normal">
                certificates
              </span>{" "}
              &amp; honors
            </h3>
          </div>

          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {credentialsData.summary}
          </p>
        </Reveal>

        {/* Issuing Authorities Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-zinc-200 dark:border-white/[0.08] py-3.5 mb-8 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Issuing Authorities:
          </span>
          {credentialsData.authorities.map((auth) => (
            <span
              key={auth}
              className="text-zinc-700 dark:text-zinc-300 font-medium"
            >
              {auth}
            </span>
          ))}
        </div>

        {/* Filter Bar & View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Credentials", count: credentialsData.items.length },
              { id: "certificate", label: "Certificates", count: certCount },
              { id: "award", label: "Awards & Honors", count: awardCount },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "border border-zinc-300 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[12px] opacity-75">
                    {String(tab.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              {String(shownCount).padStart(2, "0")} /{" "}
              {String(credentialsData.items.length).padStart(2, "0")} shown
            </span>
            <div className="inline-flex items-center rounded-full border border-zinc-300 dark:border-white/10 bg-white/60 dark:bg-[#111114] p-1">
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                  viewMode === "gallery"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                Gallery
              </button>
              <button
                type="button"
                onClick={() => setViewMode("ledger")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                  viewMode === "ledger"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <List className="h-3 w-3" />
                Ledger
              </button>
            </div>
          </div>
        </div>

        {/* Gallery View (Matches Screenshot 12: 2 horizontal featured cards + 3-col grid) */}
        {viewMode === "gallery" ? (
          <div className="space-y-5">
            {/* Top 2 Horizontal Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {featuredTop.map((cred, idx) => (
                <Reveal key={cred.id} delay={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setSelectedCred(cred)}
                    className="group w-full h-full rounded-2xl surface-card-hover p-5 text-left grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                  <div className="sm:col-span-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-950 flex items-center justify-center">
                    {cred.image ? (
                      <Picture
                        src={cred.image}
                        sizes="(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw"
                        alt={cred.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Trophy className="h-8 w-8 text-zinc-400" />
                    )}
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-between h-full space-y-2.5">
                    <div>
                      <p className="font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                        {cred.index} · {cred.issuer}
                      </p>
                      <h3 className="mt-1 font-serif italic text-2xl text-zinc-950 dark:text-white leading-snug">
                        {cred.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                        {cred.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                      <span>{cred.tags.join(" · ")}</span>
                      <span className="shrink-0 whitespace-nowrap pl-3 text-zinc-900 dark:text-zinc-300">
                        Inspect ↵
                      </span>
                    </div>
                  </div>
                  </button>
                </Reveal>
              ))}
            </div>

            {/* Remaining 3-Column Grid */}
            {restGrid.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {restGrid.map((cred, idx) => (
                  <Reveal key={cred.id} delay={Math.min(idx, 5) * 45} distance={10} duration={440}>
                    <button
                      type="button"
                      onClick={() => setSelectedCred(cred)}
                      className="group w-full h-full rounded-2xl surface-card-hover overflow-hidden text-left flex flex-col"
                    >
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 dark:border-white/[0.06] bg-zinc-950 flex items-center justify-center">
                      {cred.image ? (
                        <Picture
                          src={cred.image}
                          sizes="(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw"
                          alt={cred.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-zinc-400">
                          <Trophy className="h-7 w-7" />
                          <span className="font-mono text-[12px] uppercase tracking-widest">
                            {cred.issuer}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-grow justify-between space-y-3">
                      <div>
                        <p className="font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          {cred.index} · {cred.issuer} · {cred.date}
                        </p>
                        <h3 className="mt-1 font-serif italic text-xl sm:text-2xl text-zinc-950 dark:text-white leading-snug">
                          {cred.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                          {cred.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-1 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                        <span>{cred.tags[0]}</span>
                        <span className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                          Inspect <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}

            {filtered.length > 5 && (
              <div className="flex justify-center pt-3">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((v) => !v)}
                  className="min-h-[44px] rounded-full border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-6 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-500 dark:hover:border-white/35 transition-colors"
                >
                  {showAll ? "Show fewer" : `Show all ${filtered.length}`}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Ledger Table View */
          <div className="divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
            {filtered.map((cred) => (
              <button
                key={cred.id}
                type="button"
                onClick={() => setSelectedCred(cred)}
                className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 px-3 text-left hover:bg-zinc-100/70 dark:hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {cred.index}
                  </span>
                  <span className="font-serif italic text-xl sm:text-2xl text-zinc-950 dark:text-white truncate">
                    {cred.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 pl-8 sm:pl-0 shrink-0 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                  <span>{cred.issuer}</span>
                  <span>{cred.date}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Credential Inspection Modal */}
      {selectedCred && (
        <Dialog
          label={selectedCred.title}
          onClose={() => setSelectedCred(null)}
          backdropClassName="z-[75] items-center bg-black/85 p-4"
          className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#111114] text-zinc-100 shadow-2xl"
        >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-zinc-400">
                  {selectedCred.index} · {selectedCred.issuer} ·{" "}
                  {selectedCred.date}
                </p>
                <h3 className="mt-1 font-serif italic text-2xl sm:text-3xl text-white">
                  {selectedCred.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCred(null)}
                aria-label="Close"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedCred.image && (
              <div className="max-h-[48vh] bg-black flex items-center justify-center overflow-hidden border-b border-white/10">
                <Picture
                  src={selectedCred.image}
                  sizes="(min-width: 700px) 672px, 100vw"
                  alt={selectedCred.title}
                  className="max-h-[48vh] w-auto object-contain"
                />
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-4">
              <p className="text-sm leading-relaxed text-zinc-300">
                {selectedCred.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {selectedCred.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[12px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {selectedCred.pdfUrl && (
                    <a
                      href={selectedCred.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-zinc-950 px-4 py-1.5 text-xs font-medium hover:opacity-90"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Open PDF
                    </a>
                  )}
                  {selectedCred.verifyUrl && (
                    <a
                      href={selectedCred.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-1.5 text-xs text-white hover:bg-white/10"
                    >
                      Verify <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
        </Dialog>
      )}
    </div>
  );
}
