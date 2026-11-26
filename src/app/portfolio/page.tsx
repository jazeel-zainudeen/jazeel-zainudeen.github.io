import { projectsData } from "@/data/projects";
import { PortfolioFilterGrid } from "@/components/portfolio/PortfolioFilterGrid";
import { TawkButton } from "@/components/ui/TawkButton";
import { Magnetic } from "@/components/interactive/Magnetic";
import { SplitReveal } from "@/components/interactive/SplitReveal";
import { PortfolioGridCanvas } from "@/components/portfolio/PortfolioGridCanvas";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Jazeel Zainudeen",
  description:
    "A showcase of my recent production systems spanning custom ERP platforms, HRMS dashboards, e-commerce architectures, and cloud APIs.",
  robots: {
    index: true,
    follow: true,
    noimageindex: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function PortfolioListingPage() {
  return (
    <div className="relative min-h-screen bg-background pt-28 pb-24 sm:pt-36 overflow-hidden">
      {/* Interactive architectural blueprint grid canvas */}
      <div className="pointer-events-none absolute inset-0 z-0 h-[650px] w-full overflow-hidden">
        <PortfolioGridCanvas />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation with Generous Separation */}
        <div className="mb-10 sm:mb-12">
          <Magnetic strength={0.25}>
            <Link
              href="/"
              data-cursor="BACK"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/60 px-4 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-md transition-colors hover:border-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </Magnetic>
        </div>

        {/* Spacious Header Section */}
        <div className="mb-14 sm:mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-8 border-b border-border/60">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-1.5 w-6 rounded-full bg-brand" />
              <span className="font-display text-xs font-medium text-brand-glow">
                Curated Production Work
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-foreground mb-5 leading-[1.08]">
              <SplitReveal triggerOnScroll={false}>
                <span>Engineering Portfolio</span>
              </SplitReveal>
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              A curated selection of robust web and enterprise applications I&apos;ve developed, from multi-store retail ERPs to mission-critical corporate platforms.
            </p>
          </div>

          {/* Clean Metric Badge on the Right */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-border/80 bg-surface/50 px-5 py-3 backdrop-blur-md shadow-xs">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
              <div className="text-left">
                <div className="font-mono text-xs font-semibold text-foreground">6 PRODUCTION SYSTEMS</div>
                <div className="text-[0.68rem] text-muted-foreground">Architected, Deployed, Scaled</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filterable Grid Section */}
        <div className="mt-12">
          <PortfolioFilterGrid projects={projectsData} />
        </div>

        {/* CTA Section */}
        <div className="mt-28 rounded-3xl bg-surface/60 px-6 py-16 text-center sm:px-12 border border-border/70 shadow-sm relative overflow-hidden backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent pointer-events-none" />
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Have a custom requirement in mind?
          </h2>
          <p className="mx-auto max-w-xl text-base text-muted-foreground mb-8 leading-relaxed">
            Whether you need a dedicated full stack developer or a custom web application architected from scratch, let&apos;s talk scope.
          </p>
          <div className="flex justify-center">
            <Magnetic strength={0.3}>
              <TawkButton
                data-cursor="HELLO"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-xs font-semibold text-background shadow-lg transition-colors hover:bg-brand-glow active:scale-95"
              >
                <span>Start a conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TawkButton>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  );
}
