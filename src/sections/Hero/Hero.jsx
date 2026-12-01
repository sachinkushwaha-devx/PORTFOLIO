import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './Hero.css'

const creativeCode = "const creative = 'always'"

const renderHeadlineCharacters = (text) =>
  Array.from(text, (character, index) => (
    <span className="preview__title-character" key={index}>
      {character}
    </span>
  ))

function Hero() {
  const heroRef = useRef(null)
  const [typedCode, setTypedCode] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? creativeCode
      : '',
  )

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    let characterIndex = motionPreference.matches ? creativeCode.length : 0
    let deleting = false
    let timer

    const typeNextCharacter = () => {
      if (motionPreference.matches) return

      if (!deleting && characterIndex < creativeCode.length) {
        characterIndex += 1
        setTypedCode(creativeCode.slice(0, characterIndex))
        timer = window.setTimeout(typeNextCharacter, 65)
      } else if (!deleting) {
        deleting = true
        timer = window.setTimeout(typeNextCharacter, 1000)
      } else if (characterIndex > 0) {
        characterIndex -= 1
        setTypedCode(creativeCode.slice(0, characterIndex))
        timer = window.setTimeout(typeNextCharacter, 45)
      } else {
        deleting = false
        timer = window.setTimeout(typeNextCharacter, 260)
      }
    }

    const handleMotionChange = (event) => {
      window.clearTimeout(timer)
      if (event.matches) {
        characterIndex = creativeCode.length
        deleting = false
        setTypedCode(creativeCode)
      } else {
        characterIndex = 0
        deleting = false
        setTypedCode('')
        timer = window.setTimeout(typeNextCharacter, 65)
      }
    }

    motionPreference.addEventListener('change', handleMotionChange)
    if (motionPreference.matches) setTypedCode(creativeCode)
    else timer = window.setTimeout(typeNextCharacter, 65)

    return () => {
      motionPreference.removeEventListener('change', handleMotionChange)
      window.clearTimeout(timer)
    }
  }, [])

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const highlights = Array.from(
      hero.querySelectorAll('.preview__title-highlight-bg'),
    )
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    )
    if (!finePointer.matches || highlights.length === 0) return undefined

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const moveX = highlights.map((highlight) =>
      gsap.quickTo(highlight, 'x', { duration: 0.55, ease: 'power3.out' }),
    )
    const moveY = highlights.map((highlight) =>
      gsap.quickTo(highlight, 'y', { duration: 0.55, ease: 'power3.out' }),
    )

    const resetHighlights = (immediate = false) => {
      if (immediate) {
        gsap.killTweensOf(highlights)
        gsap.set(highlights, { x: 0, y: 0 })
        return
      }

      moveX.forEach((move) => move(0))
      moveY.forEach((move) => move(0))
    }

    const handlePointerMove = (event) => {
      if (motionPreference.matches) {
        resetHighlights(true)
        return
      }

      if (
        event.target instanceof Element &&
        event.target.closest('.preview__title')
      ) {
        gsap.killTweensOf(highlights)
        return
      }

      if (event.pointerType === 'touch') {
        resetHighlights()
        return
      }

      const bounds = hero.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return

      const x = gsap.utils.clamp(
        -4,
        4,
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 8,
      )
      const y = gsap.utils.clamp(
        -4,
        4,
        ((event.clientY - bounds.top) / bounds.height - 0.5) * 8,
      )

      highlights.forEach((_, index) => {
        const depth = index === 0 ? 1 : 0.75
        moveX[index](x * depth)
        moveY[index](y * depth)
      })
    }

    const handlePointerLeave = () => resetHighlights()
    const handleMotionChange = (event) => {
      if (event.matches) resetHighlights(true)
    }

    hero.addEventListener('pointermove', handlePointerMove)
    hero.addEventListener('pointerleave', handlePointerLeave)
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', handlePointerLeave)
      motionPreference.removeEventListener('change', handleMotionChange)
      gsap.killTweensOf(highlights)
      gsap.set(highlights, { clearProps: 'transform' })
    }
  }, [])

  return (
    <>
      <section
        aria-labelledby="preview-title"
        className="preview__hero"
        ref={heroRef}
      >
        <h1
          aria-label="DESIGNING DIGITAL EXPERIENCES."
          className="preview__title font-display"
          id="preview-title"
          tabIndex={0}
        >
          <span aria-hidden="true" className="preview__title-line">
            <span className="preview__title-part">
              <span className="preview__title-reveal">
                <span className="preview__title-content">
                  {renderHeadlineCharacters('DESIGNING')}
                </span>
              </span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="preview__title-line preview__title-second"
          >
            <span className="preview__title-part">
              <span className="preview__title-reveal">
                <span className="preview__title-content">
                  {renderHeadlineCharacters('DIGITAL')}
                </span>
              </span>
            </span>{' '}
            <span className="preview__title-part preview__title-highlight">
              <span className="preview__title-reveal">
                <span
                  aria-hidden="true"
                  className="preview__title-highlight-bg"
                />
                <span className="preview__title-highlight-text">
                  {renderHeadlineCharacters('EXPERIENCES.')}
                </span>
              </span>
            </span>
          </span>
          <span aria-hidden="true" className="preview__title-caret" />
        </h1>
        <p className="preview__subtitle">
          Sachin Kushwaha
        </p>
        <p className="preview__code-line font-meta">
          <span className="sr-only">{creativeCode}</span>
          <span aria-hidden="true" className="preview__code-typing">
            {typedCode}
            <span className="preview__code-caret" />
          </span>
        </p>
        <span className="preview__accent-line" aria-hidden="true" />
      </section>

      <footer className="preview__footer font-meta">
        <span>UTTAR PRADESH, INDIA</span>
        <span>PORTFOLIO 2026</span>
      </footer>
    </>
  )
}

export default Hero
