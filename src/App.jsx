import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import SiteNavigation from './components/layout/SiteNavigation.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import Intro from './components/motion/Intro.jsx'
import InteractionEnhancements from './components/ui/InteractionEnhancements.jsx'
import OrganicBackdrop from './components/ui/OrganicBackdrop.jsx'
import About from './sections/About/About.jsx'
import Contact from './sections/Contact/Contact.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Projects from './sections/Projects/Projects.jsx'
import Skills from './sections/Skills/Skills.jsx'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const previewRef = useRef(null)
  const lenisRef = useRef(null)

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      let active = true
      let refreshFrame = 0
      const lenis = new Lenis({
        anchors: true,
        prevent: (node) =>
          node.closest('.site-menu, .project-detail__panel') !== null,
      })
      const syncScrollTrigger = () => ScrollTrigger.update()
      const tick = (time) => lenis.raf(time * 1000)
      const refreshAfterFonts = () => {
        if (!active) return

        refreshFrame = window.requestAnimationFrame(() => {
          if (active) ScrollTrigger.refresh()
        })
      }

      lenis.on('scroll', syncScrollTrigger)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      lenisRef.current = lenis

      if (document.fonts?.ready) {
        document.fonts.ready.then(refreshAfterFonts)
      } else {
        refreshAfterFonts()
      }

      return () => {
        active = false
        window.cancelAnimationFrame(refreshFrame)
        gsap.ticker.remove(tick)
        lenis.off('scroll', syncScrollTrigger)
        lenis.destroy()
        gsap.ticker.lagSmoothing(500, 33)
        lenisRef.current = null
      }
    })

    return () => motion.revert()
  }, [])

  return (
    <>
      <OrganicBackdrop />
      <div className="site-layout" ref={previewRef}>
        <main className="preview min-h-svh bg-transparent text-text-primary" id="top">
          <SiteNavigation lenisRef={lenisRef} pageRef={previewRef} />
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Contact />
        </main>
        <div className="site-footer-shell">
          <SiteFooter lenisRef={lenisRef} />
        </div>
      </div>
      <Intro pageRef={previewRef} />
      <InteractionEnhancements />
    </>
  )
}

export default App
