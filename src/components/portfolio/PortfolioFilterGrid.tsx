"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Project } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { TiltCard } from "@/components/interactive/TiltCard";
import { useSound } from "@/components/interactive/SoundEffects";
import { cn } from "@/lib/utils";

type FilterCategory = "all" | "enterprise" | "web" | "ecommerce";

const filterOptions: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "enterprise", label: "Enterprise & APIs" },
  { id: "web", label: "Web Platforms" },
  { id: "ecommerce", label: "E-Commerce" },
];

function matchesCategory(project: Project, category: FilterCategory): boolean {
  if (category === "all") return true;
  if (category === "enterprise") {
    return (
      project.tagline === "Enterprise Software" ||
      project.tagline === "Backend API"
    );
  }
  if (category === "web") {
    return (
      project.tagline === "Corporate Website Revamp" ||
      project.tagline === "Corporate Website" ||
      project.tagline === "Web Application"
    );
  }
  if (category === "ecommerce") {
    return project.tagline === "E-Commerce Platform";
  }
  return true;
}

export function PortfolioFilterGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const { playPop, playHover } = useSound();

  const filteredProjects = projects.filter((p) =>
    matchesCategory(p, activeFilter)
  );

  const showNdaCard =
    activeFilter === "all" || activeFilter === "enterprise";

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-portfolio-item]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="inline-flex flex-wrap items-center gap-2 rounded-full border border-border/80 bg-surface/60 p-1.5 backdrop-blur-md"
        >
          {filterOptions.map((opt) => {
            const isActive = activeFilter === opt.id;
            const count = projects.filter((p) =>
              matchesCategory(p, opt.id)
            ).length;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={playHover}
                onClick={() => {
                  playPop();
                  setActiveFilter(opt.id);
                }}
                className={cn(
                  "cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors",
                  isActive
                    ? "bg-foreground text-background shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{opt.label}</span>
                <span
                  className={cn(
                    "font-mono text-[0.62rem]",
                    isActive
                      ? "text-background/70"
                      : "text-muted-foreground/60"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-muted-foreground">
          Showing {filteredProjects.length} of {projects.length} public builds
        </span>
      </div>

      {/* Grid Section */}
      <div
        ref={gridRef}
        className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredProjects.map((project, idx) => (
          <div key={project.slug} data-portfolio-item className="h-full">
            <ProjectCard project={project} index={idx} />
          </div>
        ))}

        {/* Blurred "More Projects" Card */}
        {showNdaCard && (
          <div data-portfolio-item className="h-full">
            <TiltCard maxTilt={5} className="h-full">
              <div className="group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-dashed border-border/80 bg-surface/30 transition-colors hover:bg-surface/50 hover:border-brand/40 cursor-default">
                {/* Blurred Background Skeleton */}
                <div className="absolute inset-0 pointer-events-none select-none opacity-20 filter blur-[3px] transition-opacity duration-300 group-hover:opacity-35">
                  <div className="relative aspect-[4/3] w-full bg-muted/60" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="h-2 w-12 rounded-full bg-foreground/20 mb-4" />
                    <div className="h-5 w-3/4 rounded-md bg-foreground/30 mb-3" />
                    <div className="h-3 w-full rounded-md bg-foreground/20 mb-2" />
                    <div className="h-3 w-5/6 rounded-md bg-foreground/20 mb-6" />
                    <div className="mt-auto flex gap-2 pt-4 border-t border-border/50">
                      <div className="h-6 w-16 rounded-md bg-foreground/20" />
                      <div className="h-6 w-16 rounded-md bg-foreground/20" />
                    </div>
                  </div>
                </div>

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-background/90 backdrop-blur-md shadow-md border border-border/70 text-muted-foreground transition-colors duration-500 motion-safe:group-hover:scale-110 group-hover:text-brand group-hover:border-brand/40 group-hover:shadow-xl">
                    <span className="text-2xl font-light leading-none">+</span>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground mb-2">
                    And Private Internal Systems
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-[240px] leading-relaxed">
                    Several ERP, logistics, and healthcare codebases are governed by non-disclosure agreements.
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        )}
      </div>
    </div>
  );
}
