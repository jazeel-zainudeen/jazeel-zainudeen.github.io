"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

interface PreloaderProps {
  /** Route prefixes where the preloader overlay should be skipped. */
  excludedRoutes?: string[];
}

export function Preloader({ excludedRoutes = [] }: PreloaderProps) {
  const pathname = usePathname();
  const isExcluded = excludedRoutes.some((route) =>
    route === "/"
      ? pathname === "/"
      : pathname === route || pathname?.startsWith(`${route}/`)
  );
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExcluded) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    try {
      if (sessionStorage.getItem("jz_intro_seen") === "1") {
        const id = requestAnimationFrame(() => setDone(true));
        return () => cancelAnimationFrame(id);
      }
      sessionStorage.setItem("jz_intro_seen", "1");
    } catch {
      // Ignore storage errors in restricted environments
    }

    const container = containerRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    if (!container || !counter || !bar) return;

    const progress = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.to(progress, {
      value: 100,
      duration: 0.75,
      ease: "power3.inOut",
      onUpdate: () => {
        if (counter) {
          counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
        }
        if (bar) {
          bar.style.transform = `scaleX(${progress.value / 100})`;
        }
      },
    })
      .to(
        container,
        {
          yPercent: -100,
          duration: 0.65,
          ease: "power4.inOut",
        },
        "+=0.08"
      );

    return () => {
      tl.kill();
    };
  }, [isExcluded]);

  if (isExcluded || done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[10000] flex flex-col justify-between bg-ink px-6 py-8 text-ink-foreground sm:px-10 sm:py-10"
    >
      <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-foreground/60">
        <span>Jazeel Zainudeen</span>
        <span>Portfolio // 2026</span>
      </div>

      <div className="flex flex-col items-start gap-4">
        <div className="font-display text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl">
          <span ref={counterRef} className="tabular-nums">
            000
          </span>
          <span className="text-ink-foreground/30">%</span>
        </div>
        <div className="h-px w-full max-w-md overflow-hidden bg-ink-foreground/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-white will-change-transform"
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[0.68rem] text-ink-foreground/50">
        <span>Full Stack Engineer &amp; Cloud Architect</span>
        <span>Kerala, IN</span>
      </div>
    </div>
  );
}
