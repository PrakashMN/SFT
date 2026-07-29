import React from "react";
import { getLenis } from "../types/global";

import { motion, useReducedMotion } from "framer-motion";
const NAV_LINKS = [
  {
    label: "Overview",
    href: "#overview",
  },
  {
    label: "Promenade",
    href: "#retail-boulevard",
  },
  {
    label: "Residences",
    href: "#residences",
  },
  {
    label: "Specifications",
    href: "#specifications",
  },
  {
    label: "Clubhouse",
    href: "#lifestyle",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];
export const Footer: React.FC = () => {
  useReducedMotion();
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = getLenis();
    if (lenis)
      lenis.scrollTo(0, {
        duration: 1.6,
      });
    else
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
  };
  return (
    <footer className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-20 pb-10 grain-overlay">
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
      <div className="mx-auto max-w-6xl px-6">
        {" "}
        {/* Centered Typographic Brand Monument */}{" "}
        <motion.div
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
            duration: 1.0,
          }}
          className="text-center pb-16 border-b border-[var(--border)] space-y-6"
        >
          {" "}
          <a
            href="#top"
            onClick={scrollToTop}
            className="inline-block font-display text-[clamp(3.5rem,9vw,8rem)] font-light tracking-[0.06em] text-[var(--text-primary)] italic transition-all duration-700 hover:text-[var(--accent-luxury)] hover:scale-[1.02] select-none drop-shadow-[0_4px_20px_rgba(50,40,25,0.15)]"
          >
            {" "}
            S F <span className="italic font-light">Towers</span>
          </a>
          <div className="flex items-center justify-center gap-4 text-xs font-sans font-medium uppercase tracking-[0.22em] text-[var(--accent-luxury)]">
            {" "}
            <span>NEW HOMES GROUP</span>
            <span>·</span>
            <span>HUBBALLI</span>
          </div>
          <p className="font-sans text-sm text-[var(--text-muted)]/70 font-light max-w-md mx-auto">
            {" "}
            A peaceful living monument reframing the skyline of Hubballi through
            timeless architectural quietude.{" "}
          </p>
        </motion.div>{" "}
        {/* Navigation Row with Staggered Reveal */}{" "}
        <div className="py-10 flex flex-col sm:flex-row items-center justify-between gap-8 font-ui text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] border-b border-[var(--border)]">
          {" "}
          <nav className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {" "}
            {NAV_LINKS.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: idx * 0.06 + 0.3,
                }}
                className="hover:text-[var(--accent-luxury)] transition-colors relative group"
              >
                {" "}
                {link.label}{" "}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[var(--accent)] group-hover:w-full transition-all duration-500" />
              </motion.a>
            ))}{" "}
          </nav>
          <div className="flex items-center gap-6 text-xs font-semibold">
            {" "}
            <a
              href="tel:08364261955"
              className="text-[var(--accent)] hover:underline"
            >
              TEL: 0836 - 4261955
            </a>
            <a
              href="#top"
              onClick={scrollToTop}
              className="hover:text-[var(--accent-luxury)] transition-colors group flex items-center gap-1"
            >
              {" "}
              <motion.span
                whileHover={{
                  y: -3,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                }}
              >
                ↑
              </motion.span>{" "}
              TOP{" "}
            </a>
          </div>
        </div>
        {/* Bottom Attribution */}{" "}
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.5,
          }}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-ui text-[11px] text-[var(--text-muted)]/60 text-center sm:text-left"
        >
          {" "}
          <span>© 2026 S F Towers · New Homes Group. All Rights Reserved.</span>
          <span className="text-[var(--text-muted)]/90 tracking-wider">
            RERA COMPLIANT // Ar. Kiran Uppar · Er. R C Tipnis
          </span>
        </motion.div>{" "}
      </div>
    </footer>
  );
};

export default Footer;



