import React, { useState, useEffect } from "react";
import { Moon, Sun, ArrowUpRight, Menu, X } from "lucide-react";
import { personalData } from "../data/content";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "competitions", label: "Achievements" },
  { id: "connect", label: "Connect" },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenInquiry,
}) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-full border border-zinc-800/80 dark:border-white/10 bg-white/85 dark:bg-[#111114]/85 backdrop-blur-xl px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
      >
        {/* Monogram Spark Emblem */}
        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-white/[0.04] text-zinc-900 dark:text-white transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-0.5 px-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? "text-zinc-950 dark:text-white bg-zinc-200/80 dark:bg-white/[0.08]"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3 py-1.5 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Resume
          </button>
        </div>

        {/* Theme Toggle Pill */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.05] px-2.5 py-1.5 font-mono text-[12px] uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25 transition-colors"
        >
          {theme === "dark" ? (
            <>
              <Moon className="h-3 w-3" />
              <span className="hidden sm:inline">DARK</span>
            </>
          ) : (
            <>
              <Sun className="h-3 w-3" />
              <span className="hidden sm:inline">LIGHT</span>
            </>
          )}
        </button>

        {/* Say hi CTA */}
        <button
          type="button"
          onClick={onOpenInquiry}
          className="inline-flex items-center gap-1 rounded-full bg-zinc-900 dark:bg-white/[0.08] hover:bg-zinc-800 dark:hover:bg-white/15 border border-transparent dark:border-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors"
        >
          <span>Say hi</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden fixed top-20 inset-x-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-[#111114]/95 backdrop-blur-xl p-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  activeSection === item.id
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={personalData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center px-3 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06]"
            >
              Resume ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
