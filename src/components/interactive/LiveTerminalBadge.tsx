"use client";

import { useEffect, useState } from "react";

const commands = [
  "git status --clean",
  "next build --turbopack",
  "docker-compose up -d",
  "pnpm test:e2e --pass",
  "cluster: 99.99% healthy",
  "deploy --env=production",
];

export function LiveTerminalBadge() {
  const [text, setText] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentCmd = commands[cmdIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && text === currentCmd) {
      // Pause at full word before deleting
      timer = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && text === "") {
      // Finished deleting, schedule move to next command
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCmdIndex((prev) => (prev + 1) % commands.length);
      }, 200);
    } else {
      const speed = isDeleting ? 30 : 60;
      timer = setTimeout(() => {
        setText((prev) =>
          isDeleting
            ? currentCmd.slice(0, prev.length - 1)
            : currentCmd.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, cmdIndex]);

  return (
    <div
      aria-label="Live command line status"
      className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/50 px-3 py-1 font-mono text-[0.68rem] text-muted-foreground backdrop-blur-md shadow-xs transition-colors hover:border-brand-glow/40 hover:bg-surface/80"
    >
      <span className="font-bold text-brand-glow select-none">&gt;</span>
      <span className="text-foreground tracking-tight font-medium min-w-[130px] inline-block text-left">
        {text}
        <span className="inline-block w-1.5 h-3 ml-0.5 align-middle bg-brand-glow motion-safe:animate-pulse" />
      </span>
    </div>
  );
}
