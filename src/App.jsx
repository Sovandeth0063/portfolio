import React, { useState, useEffect } from "react";
import { ArrowUp, Keyboard } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection, { ProjectModal } from "./components/ProjectsSection";
import WorkSection from "./components/WorkSection";
import CompetitionsSection from "./components/CompetitionsSection";
import { TechModal } from "./components/TechStackSection";
import HighlightsSection from "./components/HighlightsSection";
import ConnectSection from "./components/ConnectSection";
import CommandPalette from "./components/CommandPalette";
import Preloader from "./components/Preloader";
import ResumeModal from "./components/ResumeModal";
import InquiryModal from "./components/InquiryModal";
import { ScrollProgressBar } from "./components/Motion";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [loaded, setLoaded] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedTech, setSelectedTech] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync dark/light theme class on root html element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  }, [theme]);

  // Global keyboard shortcuts (Cmd/Ctrl+K)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased selection:bg-white selection:text-zinc-950">
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <ScrollProgressBar />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        onOpenResume={() => setResumeOpen(true)}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        <Hero
          theme={theme}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <HighlightsSection
          onSelectProject={setSelectedProject}
          onSelectTech={setSelectedTech}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <WorkSection />
        <CompetitionsSection onSelectProject={setSelectedProject} />
        <ConnectSection
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      {/* Bottom-Left Floating Keyboard Nav Pill */}
      <div className="fixed bottom-4 left-4 z-40 hidden sm:flex">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-white/10 bg-white/85 dark:bg-[#111114]/85 backdrop-blur-xl px-3.5 py-1.5 font-mono text-[12px] text-zinc-600 dark:text-zinc-400 hover:border-zinc-500 dark:hover:border-white/25 hover:text-zinc-950 dark:hover:text-white shadow-lg transition-colors"
        >
          <Keyboard className="h-3.5 w-3.5" />
          <span>Keyboard Nav</span>
          <span className="rounded bg-zinc-200 dark:bg-white/10 px-1.5 py-0.5 text-[12px] text-zinc-800 dark:text-zinc-200">
            ⌘K
          </span>
        </button>
      </div>

      {/* Bottom-Right Floating Scroll-Top */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 dark:border-white/12 bg-white/85 dark:bg-[#111114]/85 backdrop-blur-xl text-zinc-700 dark:text-zinc-300 hover:border-zinc-500 dark:hover:border-white/30 hover:text-zinc-950 dark:hover:text-white shadow-lg transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Modals */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onSelectTech={setSelectedTech}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <TechModal
        tech={selectedTech}
        onClose={() => setSelectedTech(null)}
        onNavigateTech={setSelectedTech}
        onOpenProject={setSelectedProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
