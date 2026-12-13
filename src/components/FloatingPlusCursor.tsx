"use client";

import { useEffect, useRef } from "react";

export default function FloatingPlusCursor() {
  const plusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let isInteractive = false;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      if (plusRef.current) {
        const scale = isInteractive ? 1.35 : 1;
        const rot = isInteractive ? 45 : 0;
        plusRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX + 18;
      targetY = e.clientY + 18;
      if (curX < 0) {
        curX = targetX;
        curY = targetY;
      }
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, select")
      );
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div
      id="floating-plus"
      ref={plusRef}
      style={{ left: 0, top: 0 }}
      className="fixed pointer-events-none z-[90] text-blue-600 text-[18px] font-bold leading-none opacity-0 md:opacity-100 transition-opacity duration-200 will-change-transform"
    >
      +
    </div>
  );
}
