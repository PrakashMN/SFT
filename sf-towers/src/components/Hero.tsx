import React, { useRef, useState, useEffect } from "react";
import { getLenis } from "../types/global";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
const CountUp: React.FC<{
  end: string;
  delay?: number;
}> = ({ end, delay = 0 }) => {
  const [display, setDisplay] = useState(end);
  const numMatch = end.match(/^(\d+)(.*)$/);
  useEffect(() => {
    if (!numMatch) return;
    const target = parseInt(numMatch[1]);
    const suffix = numMatch[2];
    let frame = 0;
    const totalFrames = 50;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        frame++;
        const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
        setDisplay(Math.round(target * progress) + suffix);
        if (frame >= totalFrames) clearInterval(interval);
      }, 30);
    }, delay);
    return () => clearTimeout(timer);
  }, []);
  return <>{display}</>;
};

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const isReducedMotion = useReducedMotion() ?? false;
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const imgScale = useTransform(smoothScroll, [0, 1], [1, 1.12]);
  const imgY = useTransform(smoothScroll, [0, 1], ["0%", "15%"]);
  const contentY = useTransform(smoothScroll, [0, 1], ["0%", "-20%"]);
  const opacity = useTransform(smoothScroll, [0, 0.7], [1, 0]);
  const statsY = useTransform(smoothScroll, [0, 0.5], ["0%", "25%"]);
  const handleExplore = () => {
    const nextEl = document.querySelector("#overview") as HTMLElement;
    if (nextEl) {
      const lenis = getLenis();
      if (lenis)
        lenis.scrollTo(nextEl, {
          duration: 1.6,
          offset: -80,
        });
      else
        nextEl.scrollIntoView({
          behavior: "smooth",
        });
    }
  };
  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--bg-primary)] text-[var(--surface)] flex flex-col justify-between items-center pt-40 pb-16 md:pt-48 md:pb-20 px-6 gap-16 select-none grain-overlay"
    >
      {" "}
      {/* ── Bright Architectural Parallax Background ── */}{" "}
      <motion.div
        style={{
          y: isReducedMotion ? 0 : imgY,
          scale: isReducedMotion ? 1 : imgScale,
        }}
        className="absolute inset-0 z-0 h-[115%] w-full -mt-6"
      >
        {" "}
        <picture>
          {" "}
          <source srcSet="/images/SF1.webp" type="image/webp" />
          <img
            src="/images/SF1.png"
            alt="S F Towers Master Elevation and Architecture"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        { /* Subtle daylight overlay — warm ivory top, gentle charcoal only near text area */ }
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(247,244,238,0.06)] via-transparent to-[rgba(47,43,38,0.40)] pointer-events-none" />
      </motion.div>{" "}
      {/* ── Centered Editorial Statement ── */}{" "}
      <motion.div
        style={{
          y: isReducedMotion ? 0 : contentY,
          opacity: isReducedMotion ? 1 : opacity,
        }}
        className="relative z-10 mx-auto max-w-4xl my-auto text-center flex flex-col items-center justify-center"
      >
        {" "}
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={
            loaded
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {}
          }
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-flex items-center rounded-full bg-[var(--surface)]/15 backdrop-blur-sm border border-[var(--surface)]/15 px-5 py-2 mb-12"
        >
          <span className="font-ui text-[9px] font-normal uppercase tracking-[0.25em] text-[var(--surface)]/75">
            THE LANDMARK ESTATE IN HUBBALLI
          </span>
        </motion.div>{" "}
        <div className="overflow-hidden">
          {" "}
          <motion.h1
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={
              loaded
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 1.2,
              delay: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-light tracking-[-0.01em] text-[var(--surface)] leading-[1.15] max-w-4xl"
          >
            {" "}
            <span className="block">A Legacy of</span>
            <span className="block italic font-light text-[var(--surface)]/90">
              Refined Living
            </span>
          </motion.h1>{" "}
        </div>
        <motion.p
          initial={{
            opacity: 0,
            y: 25,
            filter: "blur(6px)",
          }}
          animate={
            loaded
              ? {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }
              : {}
          }
          transition={{
            duration: 1.0,
            delay: 0.7,
          }}
          className="font-sans text-base md:text-lg text-[var(--surface)]/85 font-normal max-w-xl leading-relaxed mt-8 px-4"
        >
          {" "}
          Immerse yourself in monumental quietude. A luxury architectural
          sanctuary engineered to elevate daily existence through timeless
          geometry, boundless space, and uncompromised tranquility.{" "}
        </motion.p>{" "}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={
            loaded
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {}
          }
          transition={{
            duration: 0.8,
            delay: 0.9,
          }}
          className="flex flex-col sm:flex-row items-center gap-5 mt-10"
        >
          {" "}
          <button
            type="button"
            onClick={handleExplore}
            className="group cursor-pointer inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-9 py-4 font-ui text-xs uppercase font-medium tracking-[0.18em] text-[var(--surface)] transition-all duration-500 shadow-[0_8px_25px_rgba(126,134,96,0.25)] hover:shadow-[0_12px_35px_rgba(126,134,96,0.35)] hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 active:scale-[0.97]"
          >
            {" "}
            <span>Begin Your Exploration</span>
            <span className="text-sm transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </button>
          <a
            href="#residences"
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector("#residences") as HTMLElement;
              if (target) {
                const lenis = getLenis();
                if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.4 });
              }
            }}
            className="font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--surface)]/70 border border-[var(--surface)]/20 rounded-full px-8 py-3.5 transition-all duration-500 hover:bg-[var(--surface)]/10 hover:text-[var(--surface)] hover:border-[var(--surface)]/30"
          >
            View Floor Plans
          </a>
        </motion.div>{" "}
      </motion.div>{" "}
      {/* ── Warm Frosted Statistics Bar ── */}{" "}
      <motion.div
        style={{
          y: isReducedMotion ? 0 : statsY,
        }}
        initial={{
          opacity: 0,
          y: 40,
          rotateX: 6,
        }}
        animate={
          loaded
            ? {
                opacity: 1,
                y: 0,
                rotateX: 0,
              }
            : {}
        }
        transition={{
          duration: 1.4,
          delay: 1.1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 w-full max-w-5xl perspective-container"
      >
        {" "}
        <div className="rounded-3xl lg:rounded-full bg-[var(--surface)]/15 backdrop-blur-lg px-8 py-5 md:px-14 md:py-6 border border-[var(--surface)]/15">
          {" "}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[var(--surface)]/10">
            {" "}
            {[
              {
                value: "2",
                suffix: " Acres",
                label: "Lush Master Estate",
                delay: 1200,
              },
              {
                value: "160",
                suffix: "",
                label: "Curated Residences",
                delay: 1400,
              },
              {
                value: "G+6",
                suffix: "",
                label: "Architectural Floors",
                delay: 0,
              },
              {
                value: "100",
                suffix: "%",
                label: "Vastu Compliant",
                delay: 1600,
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center pt-3 first:pt-0 lg:pt-0"
              >
                {" "}
                <span className="font-display text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-[var(--surface)]/90">
                  {" "}
                  {stat.delay > 0 ? (
                    <CountUp
                      end={stat.value + stat.suffix}
                      delay={stat.delay}
                    />
                  ) : (
                    stat.value
                  )}{" "}
                </span>
                <span className="font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--surface)]/50 mt-1 font-normal">
                  {" "}
                  {stat.label}{" "}
                </span>
              </div>
            ))}{" "}
          </div>
        </div>
      </motion.div>{" "}
    </section>
  );
};

export default Hero;
