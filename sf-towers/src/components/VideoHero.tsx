import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  MotionConfig,
} from "framer-motion";
import ScrollTrigger from "gsap/ScrollTrigger";

export const VideoHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const rafTick = useRef<number | null>(null);

  const progress = useMotionValue(0);
  const textOpacity = useTransform(progress, [0, 0.12], [1, 0]);
  const textY = useTransform(progress, [0, 0.12], [0, -60]);
  const endTextOpacity = useTransform(progress, [0.60, 0.80], [0, 1]);
  const endTextY = useTransform(progress, [0.60, 0.80], [30, 0]);

  const drawFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    if (
      canvas.width !== video.videoWidth ||
      canvas.height !== video.videoHeight
    ) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }, []);

  const requestSeek = useCallback(() => {
    const video = videoRef.current;
    if (
      !video ||
      !video.duration ||
      isNaN(video.duration) ||
      seekingRef.current
    )
      return;

    const target = targetTimeRef.current;
    if (Math.abs(video.currentTime - target) < 0.01) return;

    seekingRef.current = true;
    video.currentTime = target;
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    video.pause();
    video.currentTime = 0;

    const markReady = () => {
      setVideoReady(true);
      drawFrame();
    };
    video.addEventListener("loadedmetadata", markReady);
    video.addEventListener("canplaythrough", markReady);
    const fallback = setTimeout(markReady, 2000);

    const onSeeked = () => {
      seekingRef.current = false;
      drawFrame();
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.05) {
        requestSeek();
      }
    };
    video.addEventListener("seeked", onSeeked);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const raw = self.progress;
        progress.set(raw);
        if (!video.duration || isNaN(video.duration)) return;
        targetTimeRef.current = raw * video.duration;
        if (rafTick.current === null) {
          rafTick.current = requestAnimationFrame(() => {
            rafTick.current = null;
            requestSeek();
          });
        }
      },
    });

    ScrollTrigger.refresh();

    return () => {
      if (rafTick.current !== null) cancelAnimationFrame(rafTick.current);
      video.removeEventListener("loadedmetadata", markReady);
      video.removeEventListener("canplaythrough", markReady);
      video.removeEventListener("seeked", onSeeked);
      clearTimeout(fallback);
      trigger.kill();
    };
  }, [drawFrame, requestSeek]);

  return (
    <MotionConfig reducedMotion="never">
      <section
        id="top"
        ref={sectionRef}
        className="relative w-full select-none"
        style={{ height: "400vh" }}
      >
        <div
          className="sticky top-0 overflow-hidden"
          style={{
            height: "100svh",
            width: "100vw",
            marginLeft: "calc((100% - 100vw) / 2)",
          }}
        >
          <div className="absolute inset-0 w-full h-full">
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                transform: "scale(1.35)",
                transformOrigin: "center center",
              }}
            />
            <video
              ref={videoRef}
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                opacity: 0,
                pointerEvents: "none",
                zIndex: -1,
              }}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
            >
              <source src="/images/herosection_video.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pointer-events-none pt-[calc(16vh+76px)] md:pt-[calc(20vh+76px)]">
            <motion.div
              style={{ opacity: textOpacity, y: textY }}
              className="flex flex-col items-center pointer-events-auto"
            >
              <div className="overflow-hidden">
                <h1 className="font-display text-[clamp(2.6rem,6.7vw,5.65rem)] tracking-[-0.02em] leading-[1.15] text-center select-none">
                  <span className="block text-hero-white">
                    A Legacy of
                  </span>
                  <span className="block italic font-normal select-none text-hero-gold">
                    Refined Living
                  </span>
                </h1>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="pointer-events-auto mt-32 flex flex-col items-center gap-2"
            >
              <span className="font-ui text-[8px] uppercase tracking-[0.35em] text-white/30 select-none">
                Scroll to explore
              </span>
              <div className="relative h-10 w-px bg-white/10 overflow-hidden">
                <motion.div
                  className="absolute top-0 w-full bg-gradient-to-b from-white/60 to-transparent"
                  style={{ height: "35%" }}
                  animate={{ y: ["0%", "280%"] }}
                  transition={{
                    duration: 2.0,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            style={{ opacity: endTextOpacity, y: endTextY }}
            className="absolute inset-x-0 bottom-24 z-20 flex flex-col items-center text-center px-6 pointer-events-none"
          >
            <div className="font-display text-[clamp(2rem,5.2vw,4.4rem)] tracking-[-0.02em] leading-relaxed">
              <div className="text-hero-white">
                Where{" "}<span className="italic text-hero-gold">architecture</span>
              </div>
              <div className="text-hero-white">
                meets eternity.
              </div>
            </div>
            <div className="mt-8 h-px w-12 bg-gradient-to-r from-transparent via-[#D9B86A]/30 to-transparent" />
          </motion.div>

          {!videoReady && (
            <div className="absolute inset-0 bg-[#1A1815] z-40 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="relative h-px w-24 bg-[var(--accent)]/20 overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 w-1/2 bg-[var(--accent)]"
                    animate={{ x: ["-100%", "300%"] }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
                <span className="font-sans text-[9px] uppercase tracking-[0.35em] text-[var(--text-muted)]/35">
                  Preparing experience
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
};
export default VideoHero;
