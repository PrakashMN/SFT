import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { getLenis } from "../types/global";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Promenade", href: "#retail-boulevard" },
  { label: "Residences", href: "#residences" },
  { label: "Specifications", href: "#specifications" },
  { label: "Clubhouse", href: "#lifestyle" },
  { label: "Contact", href: "#contact" },
];

export const Nav: React.FC = () => {
  useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>("#top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.5;
      setSettled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveTab(href);
    const target = document.querySelector(href) as HTMLElement;
    if (!target) return;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -90, duration: 1.4 });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[60] w-full h-[76px] border-b border-[rgba(0,0,0,0.06)] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        settled
          ? "bg-[rgba(247,244,238,0.94)] backdrop-blur-[18px] shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
          : "bg-[rgba(247,244,238,0.55)] backdrop-blur-[8px] shadow-none"
      }`}>
        <div className="mx-auto flex items-center justify-between h-full px-6 md:px-10"
          style={{ maxWidth: "1400px" }}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab("#top");
              const lenis = getLenis();
              if (lenis) lenis.scrollTo(0, { duration: 1.6 });
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-3 text-left font-display text-lg md:text-xl tracking-[0.18em] font-light text-[var(--text-primary)] hover:text-[var(--accent-luxury)] transition-colors select-none"
          >
            <span>S F TOWERS</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 font-ui text-[11px] uppercase font-medium tracking-[0.18em] text-[var(--text-primary)]/85">
            {NAV_ITEMS.map((item) => {
              const isSelected = activeTab === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative py-1 transition-colors duration-300 hover:text-[var(--accent-luxury)]"
                >
                  <span className="font-light">{item.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="activeNavDot"
                      className="absolute left-1/2 -bottom-1 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:08364261955"
              className="hidden sm:inline-block font-ui text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] font-light hover:underline mr-2"
            >
              0836 - 4261955
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="rounded-full bg-[var(--accent)] px-7 py-2.5 font-ui text-[11px] uppercase font-medium tracking-[0.15em] text-[var(--surface)] transition-all duration-300 hover:bg-[var(--accent-luxury)] active:scale-95 shadow-md"
            >
              Enquire
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex lg:hidden flex-col justify-center items-center h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 text-[var(--text-primary)] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-1" : "-translate-y-1"}`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-opacity duration-200 ${mobileOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-1" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Luxury Sanctuary Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[var(--bg-secondary)]/95 backdrop-blur-2xl flex flex-col justify-center items-center px-6 lg:hidden"
          >
            <nav className="flex flex-col items-center gap-7 text-center">
              <span className="font-ui text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] mb-4 font-light">
                ✦ THE LANDMARK ESTATE ✦
              </span>
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  className="font-display text-4xl font-light italic text-[var(--text-primary)] hover:text-[var(--accent-luxury)] transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 pt-8 border-t border-[var(--border)] flex flex-col items-center gap-3 w-full"
              >
                <span className="text-xs text-[var(--text-muted)]/60 font-ui font-light">
                  HUBBALLI DIRECT CONVERSATION
                </span>
                <a
                  href="tel:08364261955"
                  className="text-lg font-display text-[var(--text-muted)] font-light"
                >
                  0836 - 4261955
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;




