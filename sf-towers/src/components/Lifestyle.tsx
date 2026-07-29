import React, { useRef } from "react";

import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
const AMENITIES = [
  "Resort-Style Swimming Pool",
  "State-of-the-Art Fitness Studio",
  "Exclusive Club Lounge",
  "Rejuvenating Spa & Sauna",
  "Yoga & Meditation Retreat",
  "Indoor Games Lounge",
];
const GALLERY = [
  {
    webp: "/images/AME1.webp",
    png: "/images/AME1.png",
    title: "The Signature Club Lounge",
    sub: "Intimate social gatherings and executive tranquility.",
  },
  {
    webp: "/images/AME2.webp",
    png: "/images/AME2.png",
    title: "Rejuvenation Spa & Wellness",
    sub: "Wellness suites engineered for total mind-body harmony.",
  },
];
const pillVariants = {
  hidden: (i: number) => ({
    opacity: 0,
    y: 20,
    scale: 0.9,
    transition: {
      delay: i * 0.05,
    },
  }),
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08 + 0.2,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export const Lifestyle: React.FC = () => {
  const isReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 18,
  });
  const bgY = useTransform(smooth, [0, 1], [70, -70]);
  const pillsY = useTransform(smooth, [0, 1], [30, -30]);
  const panelsY = useTransform(smooth, [0, 1], [45, -45]);
  const headingY = useTransform(smooth, [0, 1], [20, -20]);
  return (
    <section
      id="lifestyle"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-16 pb-16 md:pt-20 md:pb-20 grain-overlay"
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
        className="pointer-events-none absolute top-1/2 right-1/3 w-[800px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[160px] z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {" "}
        {/* Header */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : headingY,
          }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-6"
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
            className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] border border-[var(--accent)]/30 px-5 py-1.5 shadow-luxury"
          >
            {" "}
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              THE CLUB // EXECUTIVE LIFESTYLE
            </span>
          </motion.div>{" "}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="font-display text-[clamp(2.8rem,5.5vw,5rem)] font-normal tracking-[-0.02em] text-[var(--text-primary)] leading-[1.1]"
          >
            {" "}
            Exclusive privileges at the{" "}
            <span className="italic font-light text-[var(--accent-luxury)]">
              Signature Clubhouse
            </span>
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
            className="font-sans text-base md:text-lg text-[var(--text-muted)]/80 font-normal max-w-2xl mx-auto"
          >
            {" "}
            A sanctuary dedicated to recreation, relaxation, and rejuvenation in
            a world-class club setting.{" "}
          </motion.p>{" "}
        </motion.div>{" "}
        {/* Staggered 3D Amenity Capsule Pills */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : pillsY,
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-20 md:mb-24"
        >
          {" "}
          {AMENITIES.map((amenity, idx) => (
            <motion.div
              key={idx}
              custom={idx}

              variants={pillVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              whileHover={{
                scale: 1.04,
                y: -4,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
              }}
              className="card-3d rounded-full bg-[var(--surface)]/80 border border-[var(--accent)]/20 px-6 py-5 flex items-center justify-center gap-3 shadow-luxury hover:shadow-luxury-glow hover:border-[var(--accent)]/60 transition-all duration-300 group cursor-pointer text-center"
            >
              {" "}
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] group-hover:animate-pulse transition-transform" />
              <span className="font-display text-base md:text-[1.1rem] text-[var(--text-primary)] font-normal italic group-hover:text-[var(--accent-luxury)] transition-colors">
                {" "}
                {amenity}{" "}
              </span>
            </motion.div>
          ))}{" "}
        </motion.div>{" "}
        {/* 3D Gallery Showcases */}{" "}
        <motion.div
          style={{ y: isReducedMotion ? 0 : panelsY }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 perspective-container"
        >
          {GALLERY.map((panel, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                delay: idx * 0.18,
                duration: 1.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative rounded-3xl md:rounded-[2rem] overflow-hidden border border-[var(--accent)]/20 shadow-luxury-lg group cursor-pointer flex flex-col"
              style={{ minHeight: "560px" }}
            >
              {/* UPPER ZONE — lighter stage for furniture renders */}
              <div
                className="relative w-full"
                style={{
                  height: '340px',
                  background: idx === 0
                    ? 'linear-gradient(160deg, #F5EFE6 0%, #EDE3D2 60%, #E0D5C1 100%)'
                    : 'linear-gradient(160deg, #EAE7E0 0%, #DDD8CE 60%, #D4CFC4 100%)',
                }}
              >
                <picture className="block h-full w-full">
                  <source srcSet={panel.webp} type="image/webp" />
                  <img
                    src={panel.png}
                    alt={panel.title}
                    className="h-full w-full object-contain object-bottom transition-transform duration-1000 group-hover:scale-[1.03]"
                    style={idx === 0
                      ? {
                          height: '100%',
                          width: '100%',
                          filter: 'brightness(1.1) contrast(1.05) saturate(1.05) drop-shadow(0px 18px 36px rgba(80,60,30,0.18)) drop-shadow(0px 6px 12px rgba(80,60,30,0.12))',
                          paddingTop: '10%',
                        }
                      : {
                          height: '100%',
                          width: '100%',
                          filter: 'brightness(1.0) contrast(1.1) saturate(1.08) drop-shadow(0px 24px 48px rgba(60,55,45,0.22)) drop-shadow(0px 8px 16px rgba(60,55,45,0.15))',
                          paddingTop: '10%',
                        }
                    }
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </picture>

                {/* Warm bronze floor glow — very subtle */}
                <div
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 z-[5]"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(100,90,70,0.12) 0%, transparent 70%)",
                  }}
                />
              </div>

              {/* ZONE TRANSITION — gradient dissolving image into text */}
              <div
                className="pointer-events-none absolute left-0 right-0 z-10"
                style={{
                  bottom: "120px",
                  height: "160px",
                  background:
                    "linear-gradient(to bottom, transparent 0%, var(--surface) 100%)",
                }}
              />

              {/* LOWER ZONE — text area, deepest dark */}
              <div className="relative z-20 bg-[var(--bg-secondary)] border-t border-[var(--accent)]/15 px-7 md:px-9 pt-6 pb-7 md:pb-9">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-6 bg-[var(--accent)]" />
                  <span className="font-ui text-[10px] font-medium uppercase tracking-[0.25em] text-[var(--text-muted)]">
                    {`0${idx + 1} · Clubhouse`}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-normal italic text-[var(--text-primary)] leading-tight mb-2">
                  {panel.title}
                </h3>
                <p className="font-sans text-sm text-[var(--text-muted)] font-normal leading-relaxed">
                  {panel.sub}
                </p>
                <motion.div className="mt-5 flex items-center gap-2 text-[var(--accent)] group-hover:gap-4 transition-all duration-500">
                  <span className="font-ui text-[10px] uppercase tracking-[0.2em]">
                    Explore
                  </span>
                  <span className="text-base">→</span>
                </motion.div>
              </div>

              {/* Subtle border glow on hover */}
              <div className="absolute inset-0 z-30 rounded-3xl md:rounded-[2rem] border border-[var(--accent)]/0 group-hover:border-[var(--accent)]/60/25 transition-all duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>{" "}
      </div>
    </section>
  );
};

export default Lifestyle;


