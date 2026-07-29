import { useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'

export function useParallax(distance: number = 80) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 })
  const y = useTransform(smooth, [0, 1], [distance, -distance])
  return { ref, y, scrollYProgress: smooth }
}
