import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Intro.css'

function Intro({ pageRef }) {
  const introRef = useRef(null)
  const headerRef = useRef(null)
  const markRef = useRef(null)
  const identityRef = useRef(null)
  const firstWordRef = useRef(null)
  const secondWordRef = useRef(null)
  const subtitleRef = useRef(null)
  const meterRef = useRef(null)
  const counterRef = useRef(null)
  const counterTotalRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)
  const timelineRef = useRef(null)

  useLayoutEffect(() => {
    const intro = introRef.current
    const page = pageRef.current

    if (!intro) return undefined

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const activatePage = () => {
      intro.setAttribute('aria-hidden', 'true')
      gsap.set(intro, { autoAlpha: 0, pointerEvents: 'none' })

      if (intro.contains(document.activeElement)) {
        document.activeElement.blur()
      }

      page?.removeAttribute('aria-hidden')
      if (page) page.inert = false

      window.dispatchEvent(new CustomEvent('introComplete'))
    }

    if (motionPreference.matches) {
      activatePage()
      return undefined
    }

    if (page) {
      page.inert = true
      page.setAttribute('aria-hidden', 'true')
    }

    const isMobile = window.matchMedia('(max-width: 40rem)').matches
    const countDuration = isMobile ? 1.05 : 1.55
    const collapseStart = 0.1 + countDuration + (isMobile ? 0.08 : 0.12)
    const collapseDuration = isMobile ? 0.18 : 0.26
    const nameStart = collapseStart + collapseDuration - 0.04
    const secondWordStart = nameStart + (isMobile ? 0.05 : 0.08)
    const firstWordDuration = isMobile ? 0.32 : 0.42
    const secondWordDuration = isMobile ? 0.34 : 0.44
    const nameRevealEnd = secondWordStart + secondWordDuration
    const nameHold = 0.7
    const nameExitDuration = isMobile ? 0.22 : 0.24
    const panelStart = nameRevealEnd + nameHold + nameExitDuration
    const panelDuration = isMobile ? 0.22 : 0.28
    const panelStagger = isMobile ? 0.04 : 0.05
    const pageStart = panelStart + (isMobile ? 0.05 : 0.07)

    const panels = Array.from(intro.querySelectorAll('.intro__panel'))
    const wordmark = page?.querySelector('.preview__wordmark')
    const status = page?.querySelector('.preview__menu-toggle')
    const heroWordmark = page?.querySelector('.preview__visual-wordmark')
    const heroCharacter = page?.querySelector('.preview__visual-character')
    const homepageElements = [
      wordmark,
      status,
      heroWordmark,
      heroCharacter,
    ].filter(Boolean)

    let context

    try {
      context = gsap.context(() => {
        const count = { value: 0 }

        const liquidGroup = markRef.current?.querySelector('.intro__liquid-group')
        const liquidWave = markRef.current?.querySelector('.intro__liquid-wave')

        gsap.set(intro, { backgroundColor: 'var(--bg-primary)' })
        gsap.set(markRef.current, {
          autoAlpha: 1,
          scale: 1,
        })
        if (liquidGroup) {
          gsap.set(liquidGroup, { y: 64 })
        }
        if (liquidWave) {
          gsap.set(liquidWave, { x: 0 })
        }
        gsap.set(identityRef.current, { autoAlpha: 0 })
        gsap.set(firstWordRef.current, {
          clipPath: 'inset(0 100% 0 0)',
          x: -72,
        })
        gsap.set(secondWordRef.current, {
          clipPath: 'inset(0 0 0 100%)',
          x: 72,
        })
        gsap.set(subtitleRef.current, { autoAlpha: 0, y: 8 })
        gsap.set(meterRef.current, { transformOrigin: '50% 50%' })
        gsap.set(counterRef.current, { scale: 1, transformOrigin: '50% 50%' })
        gsap.set(counterTotalRef.current, {
          autoAlpha: 1,
          scale: 1,
          transformOrigin: '50% 50%',
        })
        gsap.set(trackRef.current, {
          scaleX: 1,
          transformOrigin: '50% 50%',
        })
        gsap.set(progressRef.current, {
          scaleX: 0,
          transformOrigin: '0% 50%',
        })
        gsap.set(panels, { yPercent: 0 })

        gsap.set(wordmark, { autoAlpha: 0, x: -32 })
        gsap.set(status, { autoAlpha: 0, x: 32 })
        gsap.set(heroWordmark, {
          autoAlpha: 0,
          x: -18,
          y: 8,
          scale: 0.96,
        })
        gsap.set(heroCharacter, {
          autoAlpha: 0,
          x: 20,
          y: 14,
          scale: 0.97,
        })

        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: activatePage,
        })

        if (liquidGroup) {
          // Liquid rise from bottom (y: 64) to top (y: 8, covering entire S)
          timeline.to(
            liquidGroup,
            {
              y: 8,
              duration: countDuration,
              ease: 'power1.inOut',
            },
            0.08,
          )
        }
        if (liquidWave) {
          // Fluid wavy slosh motion while liquid is rising
          timeline.to(
            liquidWave,
            {
              x: -48,
              duration: countDuration,
              ease: 'sine.inOut',
            },
            0.08,
          )
        }

        timeline
          .to(
            count,
            {
              value: 100,
              duration: countDuration,
              ease: 'none',
              onUpdate: () => {
                const value = Math.round(count.value)
                if (counterRef.current) {
                  counterRef.current.textContent = String(value).padStart(2, '0')
                }
              },
            },
            0.1,
          )
          .to(
            progressRef.current,
            { scaleX: 1, duration: countDuration, ease: 'none' },
            0.1,
          )
          .to(
            meterRef.current,
            {
              y: () => {
                const bounds = meterRef.current.getBoundingClientRect()
                return window.innerHeight / 2 - bounds.top - bounds.height / 2
              },
              scale: 0.82,
              duration: collapseDuration,
              ease: 'power4.inOut',
            },
            collapseStart,
          )
          .to(
            counterRef.current,
            { scale: 0.62, duration: collapseDuration, ease: 'power4.inOut' },
            collapseStart,
          )
          .to(
            counterTotalRef.current,
            { autoAlpha: 0, scale: 0.5, duration: collapseDuration * 0.7 },
            collapseStart,
          )
          .to(
            trackRef.current,
            { scaleX: 2.4, duration: collapseDuration, ease: 'power4.inOut' },
            collapseStart,
          )
          .to(
            markRef.current,
            { autoAlpha: 0.9, scale: 0.22, duration: collapseDuration },
            collapseStart,
          )
          .set(identityRef.current, { autoAlpha: 1 }, nameStart)
          .to(
            firstWordRef.current,
            {
              clipPath: 'inset(0 0 0 0)',
              x: 0,
              duration: firstWordDuration,
              ease: 'power4.out',
            },
            nameStart,
          )
          .to(
            secondWordRef.current,
            {
              clipPath: 'inset(0 0 0 0)',
              x: 0,
              duration: secondWordDuration,
              ease: 'power4.out',
            },
            secondWordStart,
          )
          .to(
            subtitleRef.current,
            { autoAlpha: 1, y: 0, duration: 0.22 },
            nameStart + (isMobile ? 0.14 : 0.2),
          )
          .to(
            counterRef.current,
            { autoAlpha: 0, scale: 0.2, duration: 0.16 },
            nameStart,
          )
          .to(
            trackRef.current,
            { scaleX: 3.2, duration: 0.34, ease: 'power3.inOut' },
            nameStart,
          )
          .to(
            markRef.current,
            { autoAlpha: 0, scale: 0.22, duration: 0.2 },
            nameStart,
          )
          .to(
            identityRef.current,
            {
              autoAlpha: 0,
              duration: nameExitDuration,
              ease: 'power1.out',
            },
            panelStart - nameExitDuration,
          )
          .to(
            [headerRef.current, meterRef.current],
            { autoAlpha: 0, duration: 0.16, ease: 'power1.out' },
            panelStart - 0.1,
          )
          .set(intro, { backgroundColor: 'transparent' }, panelStart)
          .to(
            panels,
            {
              yPercent: (index) => (index % 2 === 0 ? -100 : 100),
              duration: panelDuration,
              ease: 'power4.inOut',
              stagger: { each: panelStagger, from: 'center' },
            },
            panelStart,
          )
          .to(
            wordmark,
            { autoAlpha: 1, x: 0, duration: 0.26, ease: 'power3.out' },
            pageStart + 0.04,
          )
          .to(
            heroWordmark,
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.48,
              ease: 'power3.out',
            },
            pageStart,
          )
          .to(
            heroCharacter,
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: 'power3.out',
            },
            pageStart + 0.08,
          )
          .to(
            status,
            { autoAlpha: 1, x: 0, duration: 0.26, ease: 'power3.out' },
            pageStart + 0.1,
          )

        timelineRef.current = timeline
      }, intro)
    } catch (error) {
      console.error('The intro animation failed to initialize.', error)
      gsap.set(homepageElements, { clearProps: 'all' })
      gsap.set(intro, { autoAlpha: 0, pointerEvents: 'none' })
      activatePage()
      return undefined
    }

    const handleMotionChange = (event) => {
      if (event.matches) {
        timelineRef.current?.progress(1)
      }
    }

    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      motionPreference.removeEventListener('change', handleMotionChange)
      timelineRef.current = null
      context.revert()
      if (page) {
        page.inert = false
        page.removeAttribute('aria-hidden')
      }
    }
  }, [pageRef])

  const skipIntro = () => {
    timelineRef.current?.progress(1)
  }

  return (
    <div
      className="intro"
      ref={introRef}
      role="dialog"
      aria-modal="true"
      aria-label="Website introduction"
    >
      <header className="intro__header" ref={headerRef}>
        <span className="intro__label font-meta">S / SACHIN KUSHWAHA</span>
        <button className="intro__skip font-meta" onClick={skipIntro} type="button">
          SKIP INTRO
        </button>
      </header>

      <div className="intro__center">
        <svg
          aria-hidden="true"
          className="intro__mark"
          ref={markRef}
          viewBox="0 0 64 64"
        >
          <defs>
            {/* Outline container defining the S letter shape as a mask */}
            <mask id="intro-mark-mask">
              <path
                d="M12 10h40v11H23v7h20l9 9v17H12V43h29v-7H21l-9-9z"
                fill="#ffffff"
              />
            </mask>
          </defs>

          {/* Faint subtle background outline of the S */}
          <path
            d="M12 10h40v11H23v7h20l9 9v17H12V43h29v-7H21l-9-9z"
            fill="currentColor"
            opacity="0.08"
          />

          {/* Liquid content masked by the S letter */}
          <g mask="url(#intro-mark-mask)">
            <g className="intro__liquid-group">
              {/* Animated wave path that shifts horizontally while group rises vertically */}
              <path
                className="intro__liquid-wave"
                d="M -64,0 Q -48,-5 -32,0 T 0,0 Q 16,-5 32,0 T 64,0 Q 80,-5 96,0 T 128,0 L 128,70 L -64,70 Z"
                fill="currentColor"
              />
            </g>
          </g>
        </svg>

        <div className="intro__identity" ref={identityRef}>
          <h1 className="intro__title font-display">
            <span className="intro__word intro__word--first" ref={firstWordRef}>
              SACHIN
            </span>
            <span className="intro__word intro__word--second" ref={secondWordRef}>
              KUSHWAHA
            </span>
          </h1>
          <p className="intro__subtitle font-meta" ref={subtitleRef}>
            CREATIVE DEVELOPER
          </p>
        </div>
      </div>

      <div className="intro__meter font-meta" aria-hidden="true" ref={meterRef}>
        <span className="intro__counter" ref={counterRef}>
          00
        </span>
        <span className="intro__track" ref={trackRef}>
          <span className="intro__progress" ref={progressRef} />
        </span>
        <span className="intro__counter-total" ref={counterTotalRef}>
          100
        </span>
      </div>

      <div className="intro__panels" aria-hidden="true">
        <span className="intro__panel" />
        <span className="intro__panel" />
        <span className="intro__panel" />
        <span className="intro__panel" />
      </div>
    </div>
  )
}

export default Intro
