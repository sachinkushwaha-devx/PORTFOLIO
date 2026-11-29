import { useRef } from 'react'
import SiteNavigation from './components/layout/SiteNavigation.jsx'
import Intro from './components/motion/Intro.jsx'
import Projects from './sections/Projects.jsx'

function App() {
  const previewRef = useRef(null)

  return (
    <>
      <main
        className="preview min-h-svh bg-bg-primary text-text-primary"
        ref={previewRef}
      >
        <SiteNavigation pageRef={previewRef} />

        <section className="preview__hero" aria-labelledby="preview-title">
          <h1 className="preview__title font-display" id="preview-title">
            <span>DESIGNING</span>
            <span className="preview__title-second">DIGITAL EXPERIENCES.</span>
          </h1>
          <p className="preview__subtitle">
            Sachin Kushwaha <span aria-hidden="true">—</span> Web Developer
          </p>
          <span className="preview__accent-line" aria-hidden="true" />
        </section>

        <footer className="preview__footer font-meta">
          <span>DEORIA, INDIA</span>
          <span>PORTFOLIO 2026</span>
        </footer>

        <Projects />
      </main>
      <Intro pageRef={previewRef} />
    </>
  )
}

export default App
