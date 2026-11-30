import { useRef } from 'react'
import SiteNavigation from './components/layout/SiteNavigation.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import Intro from './components/motion/Intro.jsx'
import About from './sections/About/About.jsx'
import Contact from './sections/Contact/Contact.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Projects from './sections/Projects/Projects.jsx'
import Skills from './sections/Skills/Skills.jsx'

function App() {
  const previewRef = useRef(null)

  return (
    <>
      <div className="site-layout" ref={previewRef}>
        <main className="preview min-h-svh bg-bg-primary text-text-primary" id="top">
          <SiteNavigation pageRef={previewRef} />
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Contact />
        </main>
        <div className="site-footer-shell">
          <SiteFooter />
        </div>
      </div>
      <Intro pageRef={previewRef} />
    </>
  )
}

export default App
