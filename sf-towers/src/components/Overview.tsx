import React, { useRef, useState, useEffect } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
const WORDS = ["Architecture", "that", "transcends", "time."];
export const Overview: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const imgRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4]);
  const panoramaX = useTransform(scrollYProgress, [0.3, 0.9], ["2%", "-5%"]);
  const dividerScale = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const bgY = useTransform(smooth, [0, 1], [60, -60]);
  const imageY = useTransform(smooth, [0, 1], [40, -40]);
  const headingY = useTransform(smooth, [0, 1], [30, -30]);
  const statsY = useTransform(smooth, [0, 1], [20, -20]);

  const [isMobile, setIsMobile] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const el = imageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const imageSlideX = useTransform(scrollYProgress, [0, 0.3], ["-12vw", "0vw"]);
  const imageSlideXMobile = useTransform(scrollYProgress, [0, 0.3], ["-35px", "0px"]);
  const imageRevealOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const imageRevealScale = useTransform(scrollYProgress, [0, 0.25], [0.95, 1]);
  return (
    <section
      id="overview"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-12 pb-16 md:pt-12 md:pb-20 grain-overlay"
    >
      {" "}
      {/* Animated section entrance divider */}{" "}
      <motion.div
        style={{
          scaleX: dividerScale,
        }}
        className="absolute top-0 left-0 right-0 section-divider"
      />
      {/* Ambient studio lighting */}{" "}
      <motion.div
        style={{
          y: isReducedMotion ? 0 : bgY,
        }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[1000px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[140px] z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {" "}
        {/* ── Centered Staggered Word Reveal Header ── */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : headingY,
          }}
          className="text-center max-w-4xl mx-auto space-y-6 mb-20 md:mb-28"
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
              margin: "-10%",
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] border border-[var(--accent)]/20 px-5 py-1.5 shadow-luxury"
          >
            {" "}
            <span className="font-ui text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
              {" "}
              01 // THE ESTATE VISION{" "}
            </span>
          </motion.div>{" "}
          {/* Word-by-Word Masked Reveal */}{" "}
          <h2 className="font-display text-[clamp(2.8rem,6.5vw,6rem)] font-normal tracking-[-0.02em] text-[var(--text-primary)] leading-[1.08]">
            {" "}
            {WORDS.map((word, idx) => (
              <span
                key={idx}
                className="inline-block overflow-hidden mr-3 md:mr-4"
              >
                {" "}
                <motion.span
                  initial={
                    isReducedMotion
                      ? {}
                      : {
                          y: "120%",
                          rotateX: -90,
                        }
                  }
                  whileInView={{
                    y: 0,
                    rotateX: 0,
                  }}
                  viewport={{
                    once: true,
                    margin: "-10%",
                  }}
                  transition={{
                    delay: idx * 0.12,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${
                    idx === 3 ? "italic font-light text-[var(--accent-luxury)]" : ""
                  }`}
                >
                  {" "}
                  {word}{" "}
                </motion.span>{" "}
              </span>
            ))}{" "}
          </h2>
          <motion.p
            initial={{
              opacity: 0,
              y: 25,
              filter: "blur(6px)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            viewport={{
              once: true,
              margin: "-10%",
            }}
            transition={{
              duration: 0.9,
              delay: 0.4,
            }}
            className="font-sans text-base md:text-lg text-[var(--text-muted)] font-normal leading-[1.85] max-w-2xl mx-auto pt-2"
          >
            {" "}
            S F Towers is conceived not merely as a residential structure, but
            as a peaceful living monument that reframes the skyline of Hubballi
            with serene elegance and natural harmony.{" "}
          </motion.p>{" "}
        </motion.div>{" "}
        {/* ── 3D Perspective Tilt Image Showcase (SF4) ── */}{" "}
        <div className="perspective-container">
          {" "}
          <motion.div
            ref={imageRef}
            style={{
              x: isReducedMotion ? 0 : (isMobile ? imageSlideXMobile : imageSlideX),
              opacity: isReducedMotion ? 1 : imageRevealOpacity,
              scale: isReducedMotion ? 1 : imageRevealScale,
              rotateX: isReducedMotion ? 0 : imgRotateX,
              y: isReducedMotion ? 0 : imageY,
            }}
            className="relative w-full rounded-3xl md:rounded-[2.5rem] bg-[var(--surface)] border border-[var(--accent)]/25 shadow-luxury-lg group cursor-pointer card-3d"
          >
            {imageVisible ? (
              <picture className="block w-full rounded-3xl md:rounded-[2.5rem] overflow-hidden transition-transform duration-700 group-hover:scale-[1.03]">
                <source srcSet="/images/SF1.webp" type="image/webp" />
                <img
                  src="/images/SF1.png"
                  alt="S F Towers Landmark Elevation and Landscape"
                  className="w-full h-auto block filter brightness-[0.85] contrast-[1.08]"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </picture>
            ) : (
              <div className="w-full aspect-[3/2] rounded-3xl md:rounded-[2.5rem] bg-[var(--surface)]" />
            )}
            {/* Warm bronze glow overlay on hover */}{" "}
            <div className="pointer-events-none absolute inset-0 rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-gradient-to-t from-[var(--hero-overlay-strong)] via-transparent to-[var(--hero-overlay)] opacity-70 group-hover:opacity-30 transition-opacity duration-700" />
            <div className="pointer-events-none absolute inset-0 rounded-3xl md:rounded-[2.5rem] overflow-hidden bg-[var(--accent)]/0 group-hover:bg-[var(--accent-luxury)]/5 transition-colors duration-700" />
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.6,
              }}
              className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10 text-left"
            >
              {" "}
              <span className="font-ui text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--accent-luxury)] bg-[var(--bg-secondary)]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[var(--border)] inline-block mb-2 shadow-luxury">
                {" "}
                ✦ 5-BLOCK MASTER ESTATE{" "}
              </span>
              <h3 className="font-display text-xl md:text-2xl font-normal text-[var(--text-primary)] drop-shadow-[0_2px_8px_rgba(50,40,25,0.12)]">
                {" "}
                Exclusively Curated Living Community{" "}
              </h3>
            </motion.div>{" "}
          </motion.div>{" "}
        </div>
        {/* ── Staggered 2-Column Narrative with Draw-In Lines ── */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : statsY,
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 max-w-5xl mx-auto my-20 md:my-28 text-left"
        >
          {" "}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-10%",
            }}
            transition={{
              duration: 0.9,
            }}
            className="space-y-6"
          >
            {" "}
            <motion.div
              initial={{
                scaleY: 0,
              }}
              whileInView={{
                scaleY: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="origin-top"
            >
              {" "}
              <p className="font-sans text-base md:text-lg font-normal text-[var(--text-muted)]/85 leading-relaxed border-l-2 border-[var(--accent)]/50 pl-6">
                {" "}
                Set across 2 lush acres along Rajiv Nagar, this landmark estate
                combines serene green landscapes with monumental architectural
                presence, offering expansive privacy rarely found in urban
                Hubballi.{" "}
              </p>
            </motion.div>{" "}
          </motion.div>{" "}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-10%",
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
            }}
          >
            {" "}
            <p className="font-sans text-base md:text-lg font-normal text-[var(--text-muted)]/85 leading-relaxed">
              {" "}
              Every line, volume, and material texture has been meticulously
              audited to foster monumental quietude—an atmosphere where natural
              illumination, expansive high-ceilinged geometry, and absolute
              Vastu integrity converge without compromise.{" "}
            </p>
          </motion.div>{" "}
        </motion.div>{" "}
        {/* ── 3D Panoramic Strip (SF3) with Horizontal Parallax ── */}{" "}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            margin: "-5%",
          }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mt-12 w-full rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-[var(--accent)]/20 bg-[var(--surface)] shadow-luxury-lg group perspective-container"
        >
          {" "}
          <motion.div
            style={{
              x: isReducedMotion ? 0 : panoramaX,
            }}
            className="w-[110%] -ml-[5%]"
          >
            {" "}
            <div className="overflow-hidden rounded-3xl md:rounded-[2.5rem] transition-transform duration-700 group-hover:scale-[1.03]">
              <picture className="block w-full">
                {" "}
                <source srcSet="/images/SF3.webp" type="image/webp" />
                <img
                  src="/images/SF3.png"
                  alt="S F Towers Master Panorama"
                  className="w-full h-auto block filter brightness-90 contrast-105"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </picture>
            </div>
          </motion.div>{" "}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--hero-overlay)] via-transparent to-[var(--hero-overlay-strong)]/80" />
          <div className="absolute top-6 right-6 z-10">
            {" "}
            <span className="bg-[var(--surface)]/85 backdrop-blur-md border border-[var(--accent)]/20 rounded-full px-5 py-2 text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[var(--accent-luxury)] shadow-luxury">
              {" "}
              ✦ ARCHITECTURAL HORIZON{" "}
            </span>
          </div>
        </motion.div>{" "}
      </div>
    </section>
  );
};

export default Overview;


