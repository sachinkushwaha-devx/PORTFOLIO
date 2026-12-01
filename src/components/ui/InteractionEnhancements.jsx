import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './InteractionEnhancements.css'

const cursorMedia =
  '(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function InteractionEnhancements() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const progressRef = useRef(null)
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add(cursorMedia, () => {
      const cursor = cursorRef.current
      const dot = dotRef.current
      const moveX = gsap.quickTo(cursor, 'x', {
        duration: 0.12,
        ease: 'power2.out',
      })
      const moveY = gsap.quickTo(cursor, 'y', {
        duration: 0.12,
        ease: 'power2.out',
      })

      gsap.set(cursor, { xPercent: -50, yPercent: -50 })

      const updateHover = (target) => {
        const element = target instanceof Element ? target : null
        cursor.classList.toggle(
          'is-hovering',
          Boolean(
            element?.closest(
              'a, button, [role="button"], [data-cursor-hover]',
            ),
          ),
        )
        const overHeroHeading = Boolean(element?.closest('#preview-title'))
        cursor.classList.toggle('is-on-hero-heading', overHeroHeading)
        dot.classList.toggle('is-on-hero-heading', overHeroHeading)
      }

      const handlePointerMove = (event) => {
        if (event.pointerType === 'touch') return

        dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
        moveX(event.clientX)
        moveY(event.clientY)
        document.documentElement.classList.add('has-custom-cursor')
        cursor.classList.add('is-visible')
        dot.classList.add('is-visible')
      }
      const handlePointerOver = (event) => updateHover(event.target)
      const handlePointerOut = (event) => {
        if (event.relatedTarget instanceof Element) {
          updateHover(event.relatedTarget)
        } else {
          cursor.classList.remove('is-hovering', 'is-on-hero-heading')
          dot.classList.remove('is-on-hero-heading')
        }
      }
      const handlePointerLeave = () => {
        document.documentElement.classList.remove('has-custom-cursor')
        cursor.classList.remove(
          'is-visible',
          'is-hovering',
          'is-on-hero-heading',
        )
        dot.classList.remove('is-visible')
        dot.classList.remove('is-on-hero-heading')
      }
      const handlePointerDown = (event) => {
        if (event.pointerType === 'touch') handlePointerLeave()
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerover', handlePointerOver)
      document.addEventListener('pointerout', handlePointerOut)
      document.addEventListener('pointerleave', handlePointerLeave)
      document.addEventListener('pointerdown', handlePointerDown)

      return () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerover', handlePointerOver)
        document.removeEventListener('pointerout', handlePointerOut)
        document.removeEventListener('pointerleave', handlePointerLeave)
        document.removeEventListener('pointerdown', handlePointerDown)
        document.documentElement.classList.remove('has-custom-cursor')
        cursor.classList.remove(
          'is-visible',
          'is-hovering',
          'is-on-hero-heading',
        )
        dot.classList.remove('is-visible')
        dot.classList.remove('is-on-hero-heading')
        dot.style.removeProperty('transform')
        moveX.tween?.kill()
        moveY.tween?.kill()
        gsap.set(cursor, { clearProps: 'transform' })
      }
    })

    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    const track = trackRef.current
    const thumb = progressRef.current
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const moveThumb = gsap.quickTo(thumb, 'y', {
      duration: reducedMotion ? 0 : 0.16,
      ease: 'power2.out',
    })

    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        maxScroll > 0
          ? gsap.utils.clamp(0, 1, window.scrollY / maxScroll)
          : 0
      const travel = Math.max(0, track.clientHeight - thumb.offsetHeight)

      moveThumb(travel * progress)
      track.setAttribute('aria-valuenow', String(Math.round(progress * 100)))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      moveThumb.tween?.kill()
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="interaction-cursor" ref={cursorRef} />
      <div aria-hidden="true" className="interaction-cursor__dot" ref={dotRef} />
      <div
        aria-label="Page scroll progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={0}
        className="scroll-progress"
        ref={trackRef}
        role="progressbar"
      >
        <span className="scroll-progress__thumb" ref={progressRef} />
      </div>
    </>
  )
}

export default InteractionEnhancements
