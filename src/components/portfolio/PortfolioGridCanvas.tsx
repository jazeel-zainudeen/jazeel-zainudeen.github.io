"use client";

import { useEffect, useRef } from "react";

/**
 * PortfolioGridCanvas
 * An architectural, interactive blueprint grid with subtle floating nodes and
 * cursor-responsive coordinate pulses, designed specifically for the Engineering Portfolio.
 */
export function PortfolioGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const onResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    let mouseX = -1000;
    let mouseY = -1000;
    let targetMouseX = -1000;
    let targetMouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Grid nodes
    const spacing = 56;
    interface Node {
      x: number;
      y: number;
      originX: number;
      originY: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      phase: number;
    }

    const nodes: Node[] = [];
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Randomly populate about 20% of intersections with interactive tech nodes
        if (Math.random() < 0.22) {
          nodes.push({
            x: c * spacing,
            y: r * spacing,
            originX: c * spacing,
            originY: r * spacing,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            radius: Math.random() * 1.5 + 1,
            alpha: Math.random() * 0.35 + 0.15,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    let animationFrameId: number;
    let isVisible = true;
    let time = 0;

    const render = () => {
      if (!isVisible) return;
      time += 0.015;

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Architectural Grid Lines (Squares)
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(17, 24, 39, 0.035)";

      // Vertical lines
      for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Cursor Radar Spotlight / Crosshair Glow
      if (mouseX > -500 && mouseY > -500) {
        const glowGradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 280);
        glowGradient.addColorStop(0, "rgba(17, 24, 39, 0.07)");
        glowGradient.addColorStop(0.5, "rgba(55, 65, 81, 0.02)");
        glowGradient.addColorStop(1, "rgba(17, 24, 39, 0)");

        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 280, 0, Math.PI * 2);
        ctx.fill();

        // Subtle precision crosshair circle
        ctx.strokeStyle = "rgba(17, 24, 39, 0.08)";
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 70, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 3. Coordinate Dots & Connecting Vectors
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Float slightly around origin
        node.x = node.originX + Math.sin(time + node.phase) * 6;
        node.y = node.originY + Math.cos(time + node.phase) * 6;

        // Mouse repelling / interactive displacement
        const dx = mouseX - node.x;
        const dy = mouseY - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {
          const force = (1 - dist / 140) * 12;
          node.x -= (dx / dist) * force;
          node.y -= (dy / dist) * force;
        }

        // Draw node dot
        const pulseAlpha = node.alpha + Math.sin(time * 2 + node.phase) * 0.1;
        ctx.fillStyle = `rgba(17, 24, 39, ${Math.max(0.05, pulseAlpha)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connecting lines to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const ndx = node.x - other.x;
          const ndy = node.y - other.y;
          const nDist = Math.sqrt(ndx * ndx + ndy * ndy);

          if (nDist < spacing * 1.6) {
            const lineAlpha = (1 - nDist / (spacing * 1.6)) * 0.08;
            ctx.strokeStyle = `rgba(17, 24, 39, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }

      // 4. Soft Bottom Vignette Fade
      const bottomFade = ctx.createLinearGradient(0, height - 120, 0, height);
      bottomFade.addColorStop(0, "rgba(250, 250, 252, 0)");
      bottomFade.addColorStop(1, "rgba(250, 250, 252, 1)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height - 120, width, 120);

      animationFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          render();
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { threshold: 0 }
    );

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }
    render();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
