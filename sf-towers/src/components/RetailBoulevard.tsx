import React, { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export const RetailBoulevard: React.FC = () => {
  const isReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const cardRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 0, 3]);
  const imageScale = useTransform(scrollYProgress, [0.1, 0.5], [1.1, 1]);
  const bgY = useTransform(smooth, [0, 1], [80, -80]);
  const imageY = useTransform(smooth, [0, 1], [50, -50]);
  const textY = useTransform(smooth, [0, 1], [25, -25]);
  return (
    <section
      id="retail-boulevard"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-16 pb-16 md:pt-20 md:pb-16 grain-overlay"
    >
      {" "}
      {/* Animated section divider */}{" "}
      <motion.div
        initial={{
          scaleX: 0,
        }}
        whileInView={{
          scaleX: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1.2,
        }}
        className="absolute top-0 left-0 right-0 section-divider"
      />
      <motion.div
        style={{
          y: isReducedMotion ? 0 : bgY,
        }}
        className="pointer-events-none absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[var(--accent)]/5 rounded-full blur-[150px] z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {" "}
        <div className="perspective-container">
          {" "}
          <motion.div
            style={{
              rotateY: isReducedMotion ? 0 : cardRotateY,
            }}
            initial={{
              opacity: 0,
              y: 60,
              rotateX: 5,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotateX: 0,
            }}
            viewport={{
              once: true,
              margin: "-10%",
            }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="card-3d rounded-3xl md:rounded-[2.5rem] bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--surface)] border border-[var(--accent)]/20 p-8 sm:p-12 lg:p-16 shadow-luxury-lg relative overflow-hidden"
          >
            {" "}
            {/* Subtle decorative ring */}{" "}
            <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-[var(--accent)]/10 animate-[spin_120s_linear_infinite]" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full border border-[var(--accent)]/5" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {" "}
              {/* Left: Commercial Narrative with staggered reveals */}{" "}
              <motion.div
                style={{
                  y: isReducedMotion ? 0 : textY,
                }}
                className="lg:col-span-6 space-y-8 text-left"
              >
                {" "}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.7,
                  }}
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--bg-secondary)]/80 border border-[var(--accent)]/20 px-5 py-1.5 shadow-luxury"
                >
                  {" "}
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-luxury)]">
                    {" "}
                    COMMERCIAL PROMENADE{" "}
                  </span>
                </motion.div>{" "}
                <motion.h2
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1,
                  }}
                  className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-tight text-[var(--text-primary)] leading-[1.12]"
                >
                  {" "}
                  The Retail{" "}
                  <span className="italic font-light text-[var(--accent)]">
                    Boulevard
                  </span>
                </motion.h2>{" "}
                <motion.p
                  initial={{
                    opacity: 0,
                    y: 25,
                    filter: "blur(4px)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2,
                  }}
                  className="font-sans text-base md:text-lg text-[var(--text-muted)] font-normal leading-relaxed"
                >
                  {" "}
                  An exclusive luxury ground-level retail promenade engineered
                  for prestigious boutiques, high-end culinary destinations, and
                  curated lifestyle conveniences directly beneath your
                  residence.{" "}
                </motion.p>{" "}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  className="pt-4"
                >
                  {" "}
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-4 rounded-full shimmer-cta px-8 py-4 font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--surface)] transition-all duration-300 shadow-luxury-glow hover:scale-105 hover:shadow-[0_0_60px_rgba(126,134,96,0.4)] active:scale-95"
                  >
                    {" "}
                    <span>Enquire Commercial Spaces</span>
                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </motion.div>{" "}
              </motion.div>{" "}
              {/* Right: 3D Parallax Gallery Image (SF2) */}{" "}
              <motion.div
                style={{
                  y: isReducedMotion ? 0 : imageY,
                }}
                initial={{
                  opacity: 0,
                  x: 80,
                  rotateY: -8,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  rotateY: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-10%",
                }}
                transition={{
                  duration: 1.1,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-6 relative"
              >
                {" "}
                <div className="relative aspect-4/3 md:aspect-16/10 w-full rounded-2xl md:rounded-3xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)] shadow-luxury-lg group cursor-pointer">
                  {" "}
                  <motion.div
                    style={{
                      scale: isReducedMotion ? 1 : imageScale,
                    }}
                    className="h-full w-full"
                  >
                    {" "}
                    <picture>
                      {" "}
                      <source srcSet="/images/SF2.webp" type="image/webp" />
                      <img
                        src="/images/SF2.png"
                        alt="S F Towers Retail Boulevard Luxury Promenade in Hubballi"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter brightness-90 contrast-105"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                    </picture>
                  </motion.div>{" "}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--hero-overlay-strong)] via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-700" />
                  <div className="absolute bottom-5 left-5 z-10 font-sans text-xs uppercase tracking-widest text-[var(--accent-luxury)] font-medium drop-shadow-[0_2px_8px_rgba(50,40,25,0.15)]">
                    {" "}
                    ✦ GROUND LEVEL ARCHITECTURE{" "}
                  </div>
                </div>
              </motion.div>{" "}
            </div>
          </motion.div>{" "}
        </div>
      </div>
    </section>
  );
};

export default RetailBoulevard;



