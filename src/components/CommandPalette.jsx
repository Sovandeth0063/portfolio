import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  ArrowUpRight,
  X,
  FolderKanban,
  Layers,
  Award,
  Compass,
  FileText,
} from "lucide-react";
import { projectsData, techStackData, personalData } from "../data/content";
import Dialog from "./Dialog";

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onSelectTech,
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const items = useMemo(() => {
    const sections = [
      { id: "home", label: "Home — Hero & Portrait", type: "Section", href: "#home" },
      { id: "about", label: "01 · About Me", type: "Section", href: "#about" },
      { id: "skills", label: "About · Skills & Expertise", type: "Section", href: "#skills" },
      { id: "tech-stack", label: "About · Tech Stack", type: "Section", href: "#tech-stack" },
      { id: "credentials", label: "About · Credentials & Awards", type: "Section", href: "#credentials" },
      { id: "principles", label: "About · Engineering Principles", type: "Section", href: "#principles" },
      { id: "projects", label: "02 · Projects", type: "Section", href: "#projects" },
      { id: "work", label: "03 · Work Experience & Education", type: "Section", href: "#work" },
      { id: "competitions", label: "04 · Competitions & Achievements", type: "Section", href: "#competitions" },
      { id: "connect", label: "05 · Connect & Contact", type: "Section", href: "#connect" },
    ];

    const projectItems = projectsData.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      sub: p.categoryTag,
      type: "Project",
      project: p,
    }));

    const techItems = techStackData.map((t) => ({
      id: `tech-${t.id}`,
      label: t.name,
      sub: t.role,
      type: "Tech",
      tech: t,
    }));

    const all = [
      ...sections,
      ...projectItems,
      ...techItems,
      {
        id: "resume-pdf",
        label: "Open Printable Resume / CV (PDF)",
        sub: "Hour_Sovandeth_Resume.pdf",
        type: "Resume",
        external: personalData.resumeUrl,
      },
    ];

    if (!query.trim()) return all.slice(0, 12);
    const q = query.toLowerCase();
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q)) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const handlePick = (item) => {
    if (item.href) {
      onClose();
      // Re-picking the current section would not fire hashchange by itself.
      if (window.location.hash === item.href) {
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }
      window.location.hash = item.href;
    } else if (item.project) {
      onClose();
      onSelectProject(item.project);
    } else if (item.tech) {
      onClose();
      onSelectTech(item.tech);
    } else if (item.external) {
      window.open(item.external, "_blank", "noopener,noreferrer");
      onClose();
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "Project":
        return <FolderKanban className="h-3.5 w-3.5 text-zinc-400" />;
      case "Tech":
        return <Layers className="h-3.5 w-3.5 text-zinc-400" />;
      case "Resume":
        return <FileText className="h-3.5 w-3.5 text-zinc-400" />;
      default:
        return <Compass className="h-3.5 w-3.5 text-zinc-400" />;
    }
  };

  return (
    <Dialog
      label="Quick jump"
      onClose={onClose}
      backdropClassName="z-[80] items-start bg-black/70 px-4 pt-20 sm:pt-28"
      className="w-full max-w-xl rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#111114] shadow-2xl overflow-hidden"
    >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          <input
            type="text"
            data-autofocus
            aria-label="Search sections, projects and technologies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or technology..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-600 dark:placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="inline-flex items-center justify-center rounded-lg p-1 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {items.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-600 dark:text-zinc-400">
              No matching sections, projects, or tools found.
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePick(item)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {getIcon(item.type)}
                  <div className="min-w-0">
                    <p className="truncate text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.label}
                    </p>
                    {item.sub && (
                      <p className="truncate font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
                        {item.sub}
                      </p>
                    )}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[12px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  {item.type}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-zinc-200 dark:border-white/10 px-4 py-2 font-mono text-[12px] text-zinc-600 dark:text-zinc-400">
          <span>ESC to close</span>
          <span>⌘K / Ctrl+K · Quick Jump</span>
        </div>
    </Dialog>
  );
}
