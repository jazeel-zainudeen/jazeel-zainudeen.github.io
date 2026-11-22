"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState<"enter" | "active">("active");
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setDisplayChildren(children);
      setTransitionStage("enter");

      // Trigger entering animation on the next frame
      const frame = requestAnimationFrame(() => {
        setTransitionStage("active");
      });

      return () => cancelAnimationFrame(frame);
    } else {
      setDisplayChildren(children);
    }
  }, [pathname, children]);

  return (
    <div
      className={`min-h-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        transitionStage === "enter"
          ? "opacity-0 translate-y-3 filter blur-[2px]"
          : "opacity-100 translate-y-0 filter-none"
      }`}
    >
      {displayChildren}
    </div>
  );
}
