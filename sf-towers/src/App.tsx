import React from 'react'
import { MotionConfig } from 'framer-motion'
import Cursor from '@/components/Cursor'
import ScrollProgress from '@/components/ScrollProgress'
import Nav from '@/components/Nav'
import VideoHero from '@/components/VideoHero'
import Overview from '@/components/Overview'
import RetailBoulevard from '@/components/RetailBoulevard'
import Residences from '@/components/Residences'
import Specifications from '@/components/Specifications'
import Lifestyle from '@/components/Lifestyle'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div style={{ width: '100%', minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative' }}>
        <Cursor />
        <ScrollProgress />
        <Nav />
        <main style={{ width: '100%', position: 'relative' }}>
          <VideoHero />
          <Overview />
          <RetailBoulevard />
          <Residences />
          <Specifications />
          <Lifestyle />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  )
}

export default App

