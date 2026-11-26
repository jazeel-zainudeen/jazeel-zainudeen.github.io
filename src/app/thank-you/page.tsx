import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Magnetic } from "@/components/interactive/Magnetic";

export const metadata: Metadata = {
  title: "Thank You | Jazeel Zainudeen",
  description:
    "Thank you for your inquiry. Your message has been received and I will respond within 24 hours.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div className="relative min-h-[calc(100dvh-4rem)] flex items-center justify-center bg-background bg-grid-editorial px-4 pt-28 pb-20 sm:px-6 lg:px-8 overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <div className="rounded-3xl border border-border/80 bg-surface/70 p-8 sm:p-12 text-center shadow-xl backdrop-blur-xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="mb-3 inline-flex items-center gap-2">
            <span className="h-1.5 w-5 rounded-full bg-brand" />
            <span className="font-display text-xs font-medium text-brand-glow">
              Inquiry Received
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 leading-[1.1]">
            Thank you for reaching out
          </h1>

          <p className="mx-auto max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
            Your project details have been submitted successfully. I&apos;ll
            review your requirements and get back to you within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Magnetic strength={0.25}>
              <Link
                href="/"
                data-cursor="HOME"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3 font-display text-xs font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-surface active:scale-95"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </Magnetic>

            <Magnetic strength={0.25}>
              <Link
                href="/portfolio"
                data-cursor="PORTFOLIO"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 font-display text-xs font-semibold text-background transition-colors hover:bg-brand-glow active:scale-95"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Magnetic>
          </div>

          <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>Need an immediate response?</span>
            <a
              href="https://wa.me/918086482422"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display font-semibold text-brand-glow transition-colors hover:text-foreground"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
