import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { gsap } from 'gsap'
import './SiteNavigation.css'

const destinations = [
  { number: '01', label: 'WORK', href: '#work' },
  { number: '02', label: 'ABOUT', href: '#about' },
  { number: '03', label: 'SKILLS', href: '#skills' },
  { number: '04', label: 'CONTACT', href: '#contact' },
]

function SiteNavigation({ lenisRef, pageRef }) {
  const rootRef = useRef(null)
  const logoRef = useRef(null)
  const toggleRef = useRef(null)
  const plusRef = useRef(null)
  const overlayRef = useRef(null)
  const itemRefs = useRef([])
  const footerRef = useRef(null)
  const contextRef = useRef(null)
  const timelineRef = useRef(null)
  const openRef = useRef(false)
  const closingRef = useRef(false)
  const closeMenuRef = useRef(null)
  const destinationRef = useRef(null)
  const scrollStylesRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useLayoutEffect(() => {
    const context = gsap.context(() => {}, rootRef)
    contextRef.current = context

    return () => {
      timelineRef.current?.kill()
      context.revert()
      restoreScroll()
      lenisRef.current?.start()
      setPageUnavailable(false)
    }
  }, [])

  useLayoutEffect(() => {
    if (isOpen) itemRefs.current[0]?.focus()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenuRef.current?.()
        return
      }

      if (event.key !== 'Tab') return

      const firstItem = itemRefs.current[0]
      const lastItem = itemRefs.current[itemRefs.current.length - 1]

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        toggleRef.current?.focus()
      } else if (
        !event.shiftKey &&
        document.activeElement === toggleRef.current
      ) {
        event.preventDefault()
        firstItem?.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        toggleRef.current?.focus()
      } else if (
        event.shiftKey &&
        document.activeElement === toggleRef.current
      ) {
        event.preventDefault()
        lastItem?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const runInContext = (callback) => {
    const context = contextRef.current
    if (context) context.add(callback)
    else callback()
  }

  const lockScroll = () => {
    if (scrollStylesRef.current) return

    scrollStylesRef.current = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    }
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
  }

  function restoreScroll() {
    if (!scrollStylesRef.current) return

    document.documentElement.style.overflow = scrollStylesRef.current.html
    document.body.style.overflow = scrollStylesRef.current.body
    scrollStylesRef.current = null
  }

  const setPageUnavailable = (unavailable) => {
    const page = pageRef.current
    if (!page) return

    if (logoRef.current) logoRef.current.inert = unavailable
    for (const element of page.querySelectorAll(
      '.preview > :not(.site-navigation), .site-footer-shell',
    )) {
      element.inert = unavailable
      if (unavailable) element.setAttribute('aria-hidden', 'true')
      else element.removeAttribute('aria-hidden')
    }
  }

  const finishClose = () => {
    gsap.set(overlayRef.current, {
      autoAlpha: 0,
      clipPath: 'inset(0% 0% 100% 0%)',
      pointerEvents: 'none',
    })
    gsap.set(overlayRef.current.querySelectorAll('.site-menu__title'), {
      clearProps: 'transform,color',
    })
    gsap.set(overlayRef.current.querySelectorAll('.site-menu__arrow'), {
      clearProps: 'transform',
    })
    openRef.current = false
    closingRef.current = false
    setIsOpen(false)
    setPageUnavailable(false)
    restoreScroll()
    lenisRef.current?.start()

    const destination = destinationRef.current
    destinationRef.current = null
    if (destination) {
      if (window.location.hash !== destination) {
        window.history.pushState(null, '', destination)
      }
      const target = document.querySelector(destination)
      if (target && lenisRef.current) lenisRef.current.scrollTo(target)
      else target?.scrollIntoView()
    }

    toggleRef.current?.focus({ preventScroll: true })
  }

  const openMenu = () => {
    if (openRef.current || closingRef.current) return

    openRef.current = true
    setIsOpen(true)
    lockScroll()
    lenisRef.current?.stop()
    setPageUnavailable(true)

    const overlay = overlayRef.current
    const items = itemRefs.current
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    runInContext(() => {
      gsap.set(overlay, {
        autoAlpha: 1,
        clipPath: 'inset(0% 0% 100% 0%)',
        pointerEvents: 'auto',
      })
      gsap.set(items, { autoAlpha: 0, yPercent: 28 })
      gsap.set(footerRef.current, { autoAlpha: 0, y: 8 })

      if (reducedMotion) {
        gsap.set(overlay, { clipPath: 'inset(0% 0% 0% 0%)' })
        gsap.set(plusRef.current, { rotation: 45 })
        gsap.set(items, { autoAlpha: 1, yPercent: 0 })
        gsap.set(footerRef.current, { autoAlpha: 1, y: 0 })
        return
      }

      timelineRef.current = gsap
        .timeline()
        .to(
          overlay,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.68,
            ease: 'power4.inOut',
          },
          0,
        )
        .to(
          plusRef.current,
          { rotation: 45, duration: 0.46, ease: 'power3.inOut' },
          0,
        )
        .to(
          items,
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 0.62,
            stagger: 0.065,
            ease: 'power3.out',
          },
          0.3,
        )
        .to(
          footerRef.current,
          { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power3.out' },
          0.6,
        )
    })
  }

  const closeMenu = () => {
    if (!openRef.current || closingRef.current) return
    closingRef.current = true

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    timelineRef.current?.kill()

    if (reducedMotion) {
      runInContext(() => gsap.set(plusRef.current, { rotation: 0 }))
      finishClose()
      return
    }

    runInContext(() => {
      timelineRef.current = gsap
        .timeline({ onComplete: finishClose })
        .to(
          itemRefs.current,
          {
            autoAlpha: 0,
            yPercent: -18,
            duration: 0.22,
            stagger: { each: 0.025, from: 'end' },
            ease: 'power2.in',
          },
          0,
        )
        .to(
          footerRef.current,
          { autoAlpha: 0, y: 8, duration: 0.18, ease: 'power2.in' },
          0,
        )
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.52,
            ease: 'power4.inOut',
          },
          0.08,
        )
        .to(
          plusRef.current,
          { rotation: 0, duration: 0.46, ease: 'power3.inOut' },
          0,
        )
    })
  }

  closeMenuRef.current = closeMenu

  const handleToggle = () => {
    if (openRef.current) closeMenu()
    else openMenu()
  }

  const handleItemClick = (event, href) => {
    event.preventDefault()
    destinationRef.current = href
    closeMenu()
  }

  const handleItemHover = (event, active) => {
    if (
      (closingRef.current && active) ||
      (event.type === 'pointerenter' && event.pointerType === 'touch')
    ) {
      return
    }

    const link = event.currentTarget
    if (event.type === 'focus' && !link.matches(':focus-visible')) return

    const title = link.querySelector('.site-menu__title')
    const arrow = link.querySelector('.site-menu__arrow')
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion) {
      gsap.set(title, {
        x: 0,
        color: active ? 'var(--accent)' : 'var(--text-primary)',
      })
      gsap.set(arrow, { x: 0, y: 0, rotation: 0 })
      return
    }

    runInContext(() => {
      gsap.to(title, {
        x: active ? -4 : 0,
        color: active ? 'var(--accent)' : 'var(--text-primary)',
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      gsap.to(arrow, {
        x: active ? 4 : 0,
        y: active ? -4 : 0,
        rotation: active ? 12 : 0,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    })
  }

  return (
    <div
      className={`site-navigation${isOpen ? ' site-navigation--open' : ''}`}
      ref={rootRef}
    >
      <header className="preview__nav" aria-label="Site navigation">
        <a
          className="preview__wordmark font-display"
          href="/"
          aria-label="Sachin, home"
          ref={logoRef}
        >
          SACHIN<span aria-hidden="true">.</span>
        </a>
        <button
          aria-controls="site-navigation-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          className="preview__menu-toggle"
          onClick={handleToggle}
          ref={toggleRef}
          type="button"
        >
          <Plus aria-hidden="true" className="preview__menu-icon" ref={plusRef} />
        </button>
      </header>

      <div
        aria-hidden={!isOpen}
        className="site-menu"
        id="site-navigation-menu"
        inert={!isOpen}
        ref={overlayRef}
      >
        <nav aria-label="Fullscreen navigation" className="site-menu__nav">
          <ol className="site-menu__list">
            {destinations.map((destination, index) => (
              <li className="site-menu__item" key={destination.href}>
                <a
                  className="site-menu__link"
                  href={destination.href}
                  onClick={(event) => handleItemClick(event, destination.href)}
                  onFocus={(event) => handleItemHover(event, true)}
                  onBlur={(event) => handleItemHover(event, false)}
                  onPointerEnter={(event) => handleItemHover(event, true)}
                  onPointerLeave={(event) => handleItemHover(event, false)}
                  ref={(element) => {
                    itemRefs.current[index] = element
                  }}
                >
                  <span className="site-menu__number font-meta">
                    {destination.number}
                  </span>
                  <span className="site-menu__title font-display">
                    {destination.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="site-menu__arrow"
                    size={28}
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <footer className="site-menu__footer font-meta" ref={footerRef}>
          UTTAR PRADESH, INDIA
        </footer>
      </div>
    </div>
  )
}

export default SiteNavigation
