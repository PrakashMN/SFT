import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

interface Room {
  name: string;
  size: string;
}
interface ResidencePlan {
  id: string;
  label: string;
  numeral: string;
  name: string;
  description: string;
  rooms: Room[];
  image3d: string | null;
  imageFP: string;
  note?: string;
}

const PLANS: ResidencePlan[] = [
  {
    id: "plan-2",
    label: "2 BHK Classic",
    numeral: "2",
    name: "The Classic Residence",
    description:
      "A harmonious balance of space and style. Perfect for those who appreciate intelligent design and effortless elegance.",
    rooms: [
      { name: "Living / Dining", size: "23'-0\" x 12'-0\"" },
      { name: "Master Suite", size: "11'-0\" x 12'-0\"" },
      { name: "Guest Bedroom", size: "12'-11\" x 12'-0\"" },
      { name: "Gourmet Kitchen", size: "11'-0\" x 8'-8\"" },
      { name: "Puja Room", size: "5'-0\" x 3'-0\"" },
    ],
    image3d: "/images/2BHK3D.webp",
    imageFP: "/images/2BHKFP.webp",
  },
  {
    id: "plan-3",
    label: "3 BHK Signature",
    numeral: "3",
    name: "The Signature Residence",
    description:
      "Expansive and deeply comforting. Designed for growing families who desire generous private quarters alongside magnificent entertaining spaces.",
    rooms: [
      { name: "Living / Dining", size: "23'-0\" x 13'-0\"" },
      { name: "Master Suite", size: "11'-0\" x 13'-0\"" },
      { name: "Second Bedroom", size: "11'-0\" x 12'-10\"" },
      { name: "Gourmet Kitchen", size: "11'-0\" x 9'-8\"" },
      { name: "Puja Room", size: "5'-0\" x 3'-0\"" },
    ],
    image3d: "/images/3BHK3D.webp",
    imageFP: "/images/3BHKFP.webp",
  },
  {
    id: "plan-4",
    label: "4 BHK Grand",
    numeral: "4",
    name: "The Grand Estate",
    description:
      "The pinnacle of luxury at S F Towers. Featuring palatial dimensions, a dedicated staff room, and spaces crafted for grand-scale living.",
    rooms: [
      { name: "Grand Living Area", size: "26'-4\" x 13'-0\"" },
      { name: "Master Suite", size: "12'-0\" x 12'-0\"" },
      { name: "Additional Bedrooms", size: "11'-0\" x 13'-0\"" },
      { name: "Gourmet Kitchen", size: "12'-0\" x 10'-0\"" },
      { name: "Staff Quarters", size: "7'-8\" x 8'-9\"" },
    ],
    image3d: null,
    imageFP: "/images/4BHKMP.webp",
    note: "Master Plan Technical Layout",
  },
];

export const Residences: React.FC = () => {
  const [activeTab, setActiveTab] = useState("plan-2");
  const [viewMode, setViewMode] = useState<"3d" | "plan">("3d");
  const isReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const activePlan = PLANS.find((p) => p.id === activeTab) || PLANS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 18 });
  const bgY = useTransform(smooth, [0, 1], [70, -70]);
  const planY = useTransform(smooth, [0, 1], [35, -35]);
  const filtersY = useTransform(smooth, [0, 1], [20, -20]);

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setViewMode(id === "plan-4" ? "plan" : "3d");
  };

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-16 pb-16 md:pt-20 md:pb-20 grain-overlay"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute top-0 left-0 right-0 section-divider"
      />
      <motion.div
        style={{ y: isReducedMotion ? 0 : bgY }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[160px] z-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] border border-[var(--accent)]/20 px-5 py-1.5 shadow-luxury"
          >
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              THE COLLECTION // ARCHITECTURAL PLANS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-normal tracking-tight text-[var(--text-primary)] leading-[1.1]"
          >
            Curated{" "}
            <span className="italic font-light text-[var(--accent)]">
              Living Spaces
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-sans text-base md:text-lg text-[var(--text-muted)]/80 font-normal leading-[1.85] max-w-2xl mx-auto"
          >
            Immaculately designed 2, 3, and 4 bedroom residences offering
            expansive layouts, abundant natural light, and unmitigated Vastu
            compliance.
          </motion.p>

          {/* Pill Selector */}
          <motion.div
            style={{ y: isReducedMotion ? 0 : filtersY }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-4 flex justify-center"
          >
            <div className="inline-flex items-center gap-2 p-2 rounded-full glass-pill border border-[var(--accent)]/20 shadow-luxury max-w-full overflow-x-auto">
              {PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => handleTabChange(plan.id)}
                  className={`px-6 py-3 rounded-full font-ui text-xs uppercase font-medium tracking-[0.12em] transition-all duration-400 cursor-pointer whitespace-nowrap ${
                    activeTab === plan.id
                      ? "shimmer-cta text-[var(--surface)] shadow-luxury-glow scale-100"
                      : "text-[var(--text-primary)]/75 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {plan.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3D Showroom Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            style={{ y: isReducedMotion ? 0 : planY }}
            key={activePlan.id}
            initial={
              isReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 40, rotateX: 4 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -20, rotateX: -2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl md:rounded-[2.5rem] bg-gradient-to-b from-[var(--surface)] to-[var(--surface-soft)] border border-[var(--accent)]/20 p-6 sm:p-10 md:p-14 shadow-luxury-lg relative overflow-hidden perspective-container"
          >
            {/* Decorative floating circles */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[var(--accent)]/5 blur-3xl" />

            {/* Title Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10 border-b border-[var(--border)] pb-8">
              <div className="text-left">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-luxury)] block mb-2">
                  RESIDENCE PROFILE // {activePlan.numeral} BHK
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)] font-light">
                  {activePlan.name}
                </h3>
              </div>
              <div className="flex items-center gap-1 bg-[var(--bg-secondary)]/80 p-1 rounded-full border border-[var(--border)] shadow-inner">
                {activePlan.image3d ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setViewMode("3d")}
                      className={`px-5 py-2 rounded-full font-sans text-[11px] font-semibold tracking-widest uppercase transition-all cursor-pointer ${viewMode === "3d" ? "shimmer-cta text-[var(--surface)] shadow-sm" : "text-[var(--text-muted)]/70 hover:text-white"}`}
                    >
                      3D View
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("plan")}
                      className={`px-5 py-2 rounded-full font-sans text-[11px] font-semibold tracking-widest uppercase transition-all cursor-pointer ${viewMode === "plan" ? "shimmer-cta text-[var(--surface)] shadow-sm" : "text-[var(--text-muted)]/70 hover:text-white"}`}
                    >
                      Floor Plan
                    </button>
                  </>
                ) : (
                  <div className="px-6 py-2 rounded-full font-sans text-[11px] font-semibold tracking-widest uppercase text-[var(--text-muted)]">
                    ✦ Master Plan View
                  </div>
                )}
              </div>
            </div>

            {/* Gallery Stage */}
            <div className="relative w-full aspect-4/3 md:aspect-16/9 rounded-2xl md:rounded-3xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)] p-4 sm:p-8 flex items-center justify-center shadow-[inset_0_0_60px_rgba(50,40,25,0.15),0_20px_50px_rgba(50,40,25,0.10)] group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activePlan.id}-${viewMode}`}
                  initial={{ opacity: 0, scale: 0.93, rotateY: 5 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full flex items-center justify-center"
                >
                  <img
                    src={
                      viewMode === "3d" && activePlan.image3d
                        ? activePlan.image3d
                        : activePlan.imageFP
                    }
                    alt={`${activePlan.name} ${viewMode === "3d" ? "3D Render" : "Floor Plan"}`}
                    className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.04] filter drop-shadow-[0_20px_40px_rgba(50,40,25,0.12)]"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {activePlan.note && (
              <p className="text-center font-sans text-xs text-[var(--text-muted)] mt-4 tracking-wider">
                ✦ {activePlan.note}
              </p>
            )}

            {/* Room Schedule Grid */}
            <div className="mt-12 pt-8 border-t border-[var(--border)]">
              <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]/70 text-center mb-6 font-medium">
                ROOM SCHEDULE // EXACT MEASUREMENTS
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
                {activePlan.rooms.map((room, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.07, duration: 0.4 }}
                    className="card-3d rounded-2xl bg-[var(--bg-secondary)]/70 border border-[var(--accent)]/20 p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-luxury hover:border-[var(--accent)]/60 hover:bg-[var(--surface)]"
                  >
                    <span className="font-ui text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] font-normal mb-1">
                      {room.name}
                    </span>
                    <span className="font-ui text-sm md:text-base font-medium text-[var(--accent-luxury)] tracking-tight">
                      {room.size}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-4 rounded-full bg-white/10 hover:bg-[var(--accent-luxury)] border border-[var(--border-soft)] hover:border-[var(--accent)] px-10 py-4 font-ui text-xs uppercase font-medium tracking-[0.2em] text-[var(--text-primary)] hover:text-[var(--surface)] transition-all duration-300 shadow-luxury hover:shadow-luxury-glow hover:scale-105 active:scale-95"
              >
                <span>Enquire About {activePlan.name}</span>
                <span className="text-base">↗</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Residences;





