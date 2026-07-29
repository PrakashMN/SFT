import React from "react";

import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{
        scaleX,
      }}
      className="pointer-events-none fixed top-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-luxury)] to-[var(--accent)] z-[998] shadow-[0_0_12px_rgba(126,134,96,0.4)]"
    />
  );
};

export default ScrollProgress;

