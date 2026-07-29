import React, { useEffect, useRef, useState } from "react";

import gsap from "gsap";

const CURSOR_TYPES = ["default", "grow", "image", "drag"] as const;
type CursorType = typeof CURSOR_TYPES[number];
const isValidCursorType = (v: string): v is CursorType =>
  (CURSOR_TYPES as readonly string[]).includes(v);

export const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [cursorState, setCursorState] = useState<CursorType>("default");
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return; // Disable on touch devices
    }
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    // GSAP QuickTo for 60fps zero-latency updates
    const xDot = gsap.quickTo(dot, "x", {
      duration: 0.02,
      ease: "none",
    });
    const yDot = gsap.quickTo(dot, "y", {
      duration: 0.02,
      ease: "none",
    }); // Slight lerp delay for outer ring trail
    const xRing = gsap.quickTo(ring, "x", {
      duration: 0.15,
      ease: "power2.out",
    });
    const yRing = gsap.quickTo(ring, "y", {
      duration: 0.15,
      ease: "power2.out",
    });
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorEl = target.closest("[data-cursor]") as HTMLElement;
      if (cursorEl) {
        const type = cursorEl.getAttribute("data-cursor") || "grow";
        const label = cursorEl.getAttribute("data-cursor-label") || "";
        if (isValidCursorType(type)) setCursorState(type);
        setCursorText(
          type === "image" ? label || "VIEW" : type === "drag" ? "←→" : "",
        );
      } else if (
        target.closest('a, button, input, [role="button"], [role="tab"]')
      ) {
        setCursorState("grow");
        setCursorText("");
      } else {
        setCursorState("default");
        setCursorText("");
      }
    };
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });
    document.addEventListener("mouseover", handleMouseOver, {
      passive: true,
    });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);
  if (
    !isVisible &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return null;
  }
  const ringStyles: Record<CursorType, string> = {
    default: "h-10 w-10 border-[var(--border)] bg-transparent",
    grow: "h-20 w-20 border-[var(--accent)]/40 bg-[var(--surface)]/80 backdrop-blur-[2px]",
    image:
      "h-28 w-28 border-[var(--accent)]/60 bg-[var(--surface)] text-[var(--text-primary)] backdrop-blur-sm",
    drag: "h-24 w-24 border-[var(--accent)]/50 bg-[var(--surface)] text-[var(--text-primary)] shadow-2xl",
  };
  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden hidden md:block">
      {" "}
      {/* Inner precise dot */}{" "}
      <div
        ref={dotRef}
        className={`absolute -top-1 -left-1 h-2 w-2 rounded-full bg-[var(--accent-luxury)] transition-opacity duration-200 will-change-transform ${
          cursorState === "image" || cursorState === "drag"
            ? "opacity-0"
            : "opacity-100"
        }`}
      />
      {/* Outer reactive lerp ring */}{" "}
      <div
        ref={ringRef}
        className={`absolute -top-1/2 -left-1/2 flex items-center justify-center rounded-full border border-solid transition-all duration-300 ease-out will-change-transform -translate-x-1/2 -translate-y-1/2 ${
          ringStyles[cursorState]
        }`}
      >
        {" "}
        {cursorText && (
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] select-none animate-pulse">
            {" "}
            {cursorText}{" "}
          </span>
        )}{" "}
      </div>
    </div>
  );
};

export default Cursor;

