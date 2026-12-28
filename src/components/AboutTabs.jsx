import React, { useEffect, useRef, useState } from "react";

const TABS = [
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "principles", label: "Principles" },
];

/** Links that point at, or inside, a tab. */
const TAB_FOR_HASH = {
  skills: "skills",
  "tech-stack": "skills",
  credentials: "credentials",
  principles: "principles",
};

/**
 * Skills, credentials and principles as tabs. All panels stay in the DOM so
 * links such as #credentials can open the right tab and scroll to it.
 */
export default function AboutTabs({ panels }) {
  const [active, setActive] = useState("skills");
  const [target, setTarget] = useState(null);
  const barRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    const open = (hash) => {
      const id = hash.replace("#", "");
      if (!TAB_FOR_HASH[id]) return;
      setActive(TAB_FOR_HASH[id]);
      setTarget({ id });
    };
    const onHash = () => open(window.location.hash);
    // Clicking a link whose hash is already in the URL fires no hashchange.
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (link) open(link.getAttribute("href"));
    };

    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Runs after the chosen panel is visible, so there is something to scroll to.
  useEffect(() => {
    if (!target) return;
    const el =
      target.id in panels ? barRef.current : document.getElementById(target.id);
    const frame = requestAnimationFrame(() => el?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [target]);

  const onKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.id === active);
    const next = {
      ArrowRight: (i + 1) % TABS.length,
      ArrowLeft: (i - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(TABS[next].id);
    tabRefs.current[TABS[next].id].focus();
  };

  return (
    <div ref={barRef} className="scroll-mt-24">
      <div
        role="tablist"
        aria-label="More about me"
        onKeyDown={onKeyDown}
        className="flex border-b border-zinc-300 dark:border-white/12"
      >
        {TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => (tabRefs.current[tab.id] = el)}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={tab.id}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={`-mb-px min-h-[48px] flex-1 sm:flex-none border-b-2 px-2 sm:px-6 text-sm sm:text-base font-medium transition-colors ${
                selected
                  ? "border-zinc-950 text-zinc-950 dark:border-white dark:text-white"
                  : "border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {TABS.map((tab) => (
        <div
          key={tab.id}
          id={tab.id}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
          className="pt-12 scroll-mt-36"
        >
          {panels[tab.id]}
        </div>
      ))}
    </div>
  );
}
