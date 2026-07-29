import React, { useState, useRef } from "react";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export const Contact: React.FC = () => {
  const isReducedMotion = useReducedMotion() ?? false;
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const bgY = useTransform(smooth, [0, 1], [60, -60]);
  const formY = useTransform(smooth, [0, 1], [35, -35]);
  const infoY = useTransform(smooth, [0, 1], [20, -20]);
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };
  const inputClass = (field: string) =>
    `w-full rounded-2xl bg-[var(--bg-secondary)] border px-5 py-4 font-sans text-sm text-[var(--text-primary)] placeholder-white/30 focus:outline-none transition-all duration-500 shadow-inner ${
      focused === field
        ? "border-[var(--accent)] shadow-[0_0_20px_rgba(126,134,96,0.15)]"
        : "border-[var(--border)] hover:border-[var(--border-soft)]"
    }`;
  return (
    <section
      id="contact"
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
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[var(--accent)]/5 rounded-full blur-[150px] z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {" "}
        {/* Header */}{" "}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-6">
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
              ENQUIRY & CONVERSATION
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
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
          >
            {" "}
            Begin Your{" "}
            <span className="italic font-light text-[var(--accent)]">Legacy</span>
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
            Register your expression of interest for a private architectural
            presentation and estate walkthrough.{" "}
          </motion.p>{" "}
        </div>
        {/* 3D Card */}{" "}
        <motion.div
          style={{
            y: isReducedMotion ? 0 : formY,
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
            margin: "-5%",
          }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="rounded-3xl md:rounded-[2.5rem] bg-gradient-to-b from-[var(--surface)] to-[var(--surface)] border border-[var(--accent)]/20 p-8 sm:p-12 md:p-16 shadow-luxury-lg perspective-container"
        >
          {" "}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {" "}
            {/* Form */}{" "}
            <div className="lg:col-span-6 text-left space-y-8">
              {" "}
              <div>
                {" "}
                <span className="font-sans text-xs uppercase tracking-[0.22em] text-[var(--accent-luxury)] font-semibold block mb-2">
                  PRIVATE RECEPTION
                </span>
                <h3 className="font-display text-3xl text-[var(--text-primary)] font-normal">
                  Request Private Tour
                </h3>
              </div>
              <AnimatePresence mode="wait">
                {" "}
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {" "}
                    <div className="space-y-2">
                      {" "}
                      <label
                        htmlFor="name"
                        className="block font-sans text-xs uppercase tracking-wider text-[var(--text-muted)]/80 font-medium"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        required
                        placeholder="e.g. Rajesh Kumar"
                        className={inputClass("name")}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {" "}
                      <div className="space-y-2">
                        {" "}
                        <label
                          htmlFor="phone"
                          className="block font-sans text-xs uppercase tracking-wider text-[var(--text-muted)]/80 font-medium"
                        >
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onFocus={() => setFocused("phone")}
                          onBlur={() => setFocused(null)}
                          required
                          placeholder="+91 98765 43210"
                          className={inputClass("phone")}
                        />
                      </div>
                      <div className="space-y-2">
                        {" "}
                        <label
                          htmlFor="email"
                          className="block font-sans text-xs uppercase tracking-wider text-[var(--text-muted)]/80 font-medium"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          onFocus={() => setFocused("email")}
                          onBlur={() => setFocused(null)}
                          required
                          placeholder="name@domain.com"
                          className={inputClass("email")}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      {" "}
                      <label
                        htmlFor="message"
                        className="block font-sans text-xs uppercase tracking-wider text-[var(--text-muted)]/80 font-medium"
                      >
                        Preferred Residence
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        placeholder="I am interested in the 3 BHK..."
                        className={inputClass("message") + " resize-none"}
                      />
                    </div>
                    <div className="pt-2">
                      {" "}
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-4 rounded-full shimmer-cta px-10 py-4 font-ui text-xs uppercase font-medium tracking-[0.2em] text-[var(--surface)] transition-all duration-300 shadow-luxury-glow cursor-pointer hover:scale-105 hover:shadow-[0_0_60px_rgba(126,134,96,0.4)] active:scale-95"
                      >
                        {" "}
                        <span>Submit Expression of Interest</span>
                        <span className="text-base">→</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      rotateX: 10,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotateX: 0,
                    }}
                    transition={{
                      duration: 0.6,
                    }}
                    className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--accent)]/20 p-8 sm:p-10 text-center space-y-4 shadow-luxury-glow"
                  >
                    {" "}
                    <div className="mx-auto h-14 w-14 rounded-full bg-[var(--surface)] border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent)] text-2xl font-bold animate-glow">
                      ✓
                    </div>
                    <h4 className="font-display text-2xl text-[var(--text-primary)]">
                      Enquiry Received
                    </h4>
                    <p className="font-sans text-sm text-[var(--text-muted)]/80 leading-relaxed font-normal">
                      Thank you,{" "}
                      <span className="font-semibold text-[var(--text-primary)]">
                        {formData.name || "Valued Guest"}
                      </span>
                      . Our concierge will reach out to schedule your private
                      estate viewing.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="font-sans text-xs uppercase font-semibold text-[var(--accent)] tracking-widest hover:underline pt-2 inline-block"
                    >
                      ✦ Submit another
                    </button>
                  </motion.div>
                )}{" "}
              </AnimatePresence>
            </div>
            {/* Map & Address */}{" "}
            <motion.div
              style={{
                y: isReducedMotion ? 0 : infoY,
              }}
              initial={{
                opacity: 0,
                x: 60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1.0,
                delay: 0.2,
              }}
              className="lg:col-span-6 space-y-8"
            >
              {" "}
              <div className="card-3d relative aspect-4/3 sm:aspect-16/11 w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] shadow-luxury-lg group">
                {" "}
                <iframe
                  title="S F Towers Location"
                  src="https://www.google.com/maps?q=Unkal+Village,+Vidyanagar,+Hubballi&output=embed"
                  className="w-full h-full border-0 filter grayscale-[40%] contrast-105 transition-all duration-700 group-hover:filter-none"
                  loading="lazy"
                  allowFullScreen={false}
                />
              </div>
              <div className="card-3d rounded-2xl bg-[var(--bg-secondary)]/80 border border-[var(--border)] p-6 sm:p-8 space-y-4 text-left font-sans text-sm shadow-luxury">
                {" "}
                <span className="font-semibold text-[var(--text-muted)] uppercase tracking-[0.2em] text-xs block">
                  NEW HOMES GROUP // SITE COORDINATES
                </span>
                <p className="text-[var(--text-muted)]/85 leading-relaxed font-light text-sm">
                  RS No 555A/1 + 556A + 556A/3, Rajiv Nagar, Daneshwari Nagar,
                  <br />
                  Unkal Village, Vidyanagar,{" "}
                  <span className="font-medium text-[var(--text-primary)]">Hubballi</span>
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-6 text-xs uppercase tracking-wider font-semibold">
                  {" "}
                  <a
                    href="tel:08364261955"
                    className="text-[var(--text-primary)] hover:text-[var(--accent-luxury)] transition-colors"
                  >
                    TEL: 0836 - 4261955
                  </a>
                  <a
                    href="https://wa.me/918364261955"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] hover:underline"
                  >
                    WHATSAPP: +91 83642 61955
                  </a>
                </div>
              </div>
            </motion.div>{" "}
          </div>
        </motion.div>{" "}
      </div>
    </section>
  );
};

export default Contact;



