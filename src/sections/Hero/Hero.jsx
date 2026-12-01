import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portfolioWordmark from '../../assets/images/a_transparent_background_png_style_graphic_composi.webp'
import animePortrait from '../../assets/images/Neon Ribbon Anime Portrait.webp'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

function Hero() {
  const heroRef = useRef(null)

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const identity = hero.querySelector('.preview__identity')
    const wordmark = hero.querySelector('.preview__visual-wordmark-layer')
    const character = hero.querySelector('.preview__visual-character-layer')
    const glow = hero.querySelector('.preview__visual-glow')
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const mobile = () => window.matchMedia('(max-width: 40rem)').matches
      const compact = () => window.matchMedia('(max-width: 64rem)').matches
      const wordmarkX = () => (mobile() ? -12 : compact() ? -32 : -58)
      const characterX = () => (mobile() ? 16 : compact() ? 38 : 68)
      const characterY = () => (mobile() ? -12 : compact() ? -24 : -40)

      gsap
        .timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .to(
          identity,
          {
            x: () => (mobile() ? -8 : compact() ? -20 : -36),
            autoAlpha: 0,
            duration: 1,
            ease: 'none',
          },
          0,
        )
        .to(
          wordmark,
          {
            x: wordmarkX,
            scale: () => (mobile() ? 0.98 : 0.93),
            autoAlpha: 0,
            duration: 1,
            ease: 'none',
          },
          0,
        )
        .to(
          character,
          {
            x: characterX,
            y: characterY,
            scale: () => (mobile() ? 0.98 : 0.95),
            autoAlpha: 0,
            duration: 1,
            ease: 'none',
          },
          0,
        )
        .to(
          glow,
          { opacity: 0.72, duration: 0.32, ease: 'none' },
          0.12,
        )
        .to(glow, { opacity: 0, duration: 0.56, ease: 'none' }, 0.44)
    })

    return () => motion.revert()
  }, [])

  return (
    <section
      aria-labelledby="hero-name"
      className="preview__hero"
      ref={heroRef}
    >
      <div className="preview__identity">
        <h1 className="preview__name font-display" id="hero-name">
          <span>Sachin</span>
          <span>Kushwaha</span>
        </h1>
        <p className="preview__role font-meta">
          SOFTWARE ENGINEER · DESIGNER
        </p>
      </div>
      <div className="preview__visual" aria-label="Sachin Kushwaha portfolio artwork">
        <span className="preview__visual-glow" aria-hidden="true" />
        <div className="preview__visual-wordmark-layer" aria-hidden="true">
          <img
            alt=""
            className="preview__visual-wordmark"
            src={portfolioWordmark}
          />
        </div>
        <div className="preview__visual-character-layer">
          <img
            alt="Anime developer character wrapped in a neon lime ribbon"
            className="preview__visual-character"
            src={animePortrait}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
