import React, { useRef } from "react";

import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

interface SpecItem {
  index: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
const SPECS: SpecItem[] = [
  {
    index: "01",
    title: "Structure & Design",
    description:
      "Earthquake-resistant RCC framed structure, contemporary luxury façade, and 100% Vastu-compliant architectural planning.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8 stroke-[var(--accent)]"
        strokeWidth="1.5"
      >
        <path
          d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    index: "02",
    title: "Doors & Windows",
    description:
      "Premium main timber doors, flush internal doors, expansive oversized UPVC/aluminium windows, and toughened glass balconies.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8 stroke-[var(--accent)]"
        strokeWidth="1.5"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 12h16M12 4v16" />
      </svg>
    ),
  },
  {
    index: "03",
    title: "Flooring Finishes",
    description:
      "Premium imported vitrified tile selections across living suites and master quarters, with specialized anti-skid ceramic in bathrooms.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8 stroke-[var(--accent)]"
        strokeWidth="1.5"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    index: "04",
    title: "Electrical Engineering",
    description:
      "Concealed flame-retardant copper wiring, modular switches of a reputed global brand, and 100% emergency generator power backup.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8 stroke-[var(--accent)]"
        strokeWidth="1.5"
      >
        <path
          d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
const cardVariants = {
  hidden: (i: number) => ({
    opacity: 0,
    y: 50,
    rotateX: 8,
    scale: 0.95,
    transition: {
      delay: i * 0.1,
    },
  }),
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      delay: i * 0.12 + 0.2,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export const Specifications: React.FC = () => {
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
  const bgY = useTransform(smooth, [0, 1], [80, -80]);
  const cardsY = useTransform(smooth, [0, 1], [40, -40]);
  const headingY = useTransform(smooth, [0, 1], [25, -25]);
  return (
    <section
      id="specifications"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-16 pb-16 md:pt-20 md:pb-16 grain-overlay"
    >
      {" "}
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
        className="pointer-events-none absolute bottom-1/4 left-1/3 w-[700px] h-[700px] bg-[var(--accent)]/5 rounded-full blur-[160px] z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {" "}
        {/* Header */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : headingY,
          }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-6"
        >
          {" "}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] border border-[var(--accent)]/20 px-5 py-1.5 shadow-luxury"
          >
            {" "}
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              MATERIAL INTEGRITY // RERA COMPLIANT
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
            }}
            className="font-display text-[clamp(2.8rem,5.5vw,5rem)] font-normal tracking-tight text-[var(--text-primary)] leading-[1.12]"
          >
            {" "}
            Specifications{" "}
            <span className="italic font-light text-[var(--accent)]">& Finishes</span>
          </motion.h2>{" "}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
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
              delay: 0.15,
            }}
            className="font-sans text-base md:text-lg text-[var(--text-muted)]/80 font-normal leading-[1.85] max-w-2xl mx-auto"
          >
            {" "}
            Uncompromising material craftsmanship, structural durability, and
            refined finishing standards across every residence.{" "}
          </motion.p>{" "}
        </motion.div>{" "}
        {/* 3D Staggered Grid */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : cardsY,
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 perspective-container"
        >
          {" "}
          {SPECS.map((item, idx) => (
            <motion.div
              key={item.index}
              custom={idx}

              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-5%",
              }}
              className="card-3d rounded-3xl md:rounded-[2rem] bg-gradient-to-br from-[var(--surface)] to-[var(--surface-soft)] border border-[var(--accent)]/20 p-8 sm:p-12 shadow-luxury-lg group flex flex-col justify-between"
            >
              {" "}
              <div>
                {" "}
                <div className="flex items-center justify-between gap-4 mb-8">
                  {" "}
                  <motion.div
                    whileHover={{
                      scale: 1.15,
                      rotate: 5,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="p-4 rounded-2xl bg-[var(--bg-secondary)]/80 border border-[var(--accent)]/20 shadow-luxury group-hover:shadow-luxury-glow transition-all duration-500"
                  >
                    {" "}
                    {item.icon}{" "}
                  </motion.div>{" "}
                  <span className="font-display text-5xl font-light text-[var(--accent-luxury)]/25 italic">
                    {item.index} //
                  </span>
                </div>
                <h3 className="font-display text-xl font-normal text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-luxury)] transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[var(--text-muted)] font-normal leading-[1.85]">
                  {item.description}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-muted)]/60 font-sans">
                {" "}
                <span>✦ CERTIFIED GRADE A</span>
                <span className="text-[var(--text-muted)] font-medium">
                  RERA COMPLIANT
                </span>
              </div>
            </motion.div>
          ))}{" "}
        </motion.div>{" "}
      </div>
    </section>
  );
};

export default Specifications;


