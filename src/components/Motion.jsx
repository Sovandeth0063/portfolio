import React, { useEffect, useRef, useState } from "react";

/**
 * Shared reduced-motion hook so all JS-driven animations respect OS settings.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

/**
 * Restrained scroll-triggered reveal.
 * Uses GPU-only opacity + small translate (14px), triggers once per element,
 * and falls back immediately to visible state under prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 14,
  duration = 560,
  className = "",
  as: Tag = "div",
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const getInitialTransform = () => {
    if (reduced || visible) return "translate3d(0, 0, 0)";
    switch (direction) {
      case "left":
        return `translate3d(-${distance}px, 0, 0)`;
      case "right":
        return `translate3d(${distance}px, 0, 0)`;
      case "none":
        return "translate3d(0, 0, 0)";
      case "up":
      default:
        return `translate3d(0, ${distance}px, 0)`;
    }
  };

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible || reduced ? 1 : 0,
        transform: getInitialTransform(),
        transition: reduced
          ? "none"
          : `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: visible || reduced ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Editorial glowing section divider beam that draws outward on viewport entry.
 */
export function BeamDivider({ label, className = "" }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div ref={ref} className={`relative flex items-center justify-end ${className}`}>
      <div
        className="section-beam w-full origin-left"
        style={{
          transform: visible || reduced ? "scaleX(1)" : "scaleX(0.08)",
          opacity: visible || reduced ? 1 : 0,
          transition: reduced
            ? "none"
            : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease",
        }}
      />
      <span
        className="absolute right-0 rounded-full border border-zinc-300 dark:border-white/10 bg-white dark:bg-[#111114] px-3 py-1 font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-400"
        style={{
          opacity: visible || reduced ? 1 : 0,
          transform: visible || reduced ? "translate3d(0,0,0)" : "translate3d(10px,0,0)",
          transition: reduced
            ? "none"
            : "opacity 500ms ease 200ms, transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Hairline reading progress indicator at the top of the viewport.
 * GPU-composited scaleX via requestAnimationFrame.
 */
export function ScrollProgressBar() {
  const barRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let rafId = null;

    const update = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-zinc-500/40 via-zinc-900/80 to-zinc-950 dark:from-white/25 dark:via-white/70 dark:to-white"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
