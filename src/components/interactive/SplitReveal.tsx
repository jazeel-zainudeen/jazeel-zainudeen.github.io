"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface SplitRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  triggerOnScroll?: boolean;
}

export function SplitReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  y = 40,
  triggerOnScroll = true,
}: SplitRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        {
          yPercent: 100,
          y,
          opacity: 0,
        },
        {
          yPercent: 0,
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: "power4.out",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: outer,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        }
      );
    }, outer);

    return () => ctx.revert();
  }, [delay, duration, y, triggerOnScroll]);

  return (
    <div ref={outerRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
