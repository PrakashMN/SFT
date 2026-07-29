import React from 'react'
import ReactDOM from 'react-dom/client'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import App from './App'
import { setLenis } from './types/global'
import '@/styles/globals.css'

gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis({
  autoRaf: false,
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})

setLenis(lenis)

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element #root not found in index.html');
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
