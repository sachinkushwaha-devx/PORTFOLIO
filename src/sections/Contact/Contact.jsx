import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Copy, Mail } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BrandIcon from '../../components/common/BrandIcon.jsx'
import { CONTACT_EMAIL, contactSocialLinks } from '../../data/contact.js'
import './Contact.css'

const mailtoHref = `mailto:${CONTACT_EMAIL}`
const tickerLines = [
  { id: 'available', text: 'AVAILABLE FOR CREATIVE WORK' },
  { id: 'create', text: "LET'S CREATE SOMETHING MEANINGFUL" },
]

function Contact() {
  const sectionRef = useRef(null)
  const ctaRef = useRef(null)
  const ctaInnerRef = useRef(null)
  const ctaArrowRef = useRef(null)
  const tickerRef = useRef(null)
  const emailRowRef = useRef(null)
  const copyStatusRef = useRef(null)
  const copyTimeoutRef = useRef(null)
  const [copyState, setCopyState] = useState('idle')

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const motion = gsap.matchMedia()

    motion.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const eyebrow = section.querySelector('.contact__eyebrow')
        const headingLines = gsap.utils.toArray(
          '.contact__headline-line-inner',
          section,
        )
        const supporting = section.querySelector('.contact__supporting')
        const actionLabels = gsap.utils.toArray(
          '.contact__action-label',
          section,
        )
        const cta = section.querySelector('.contact__cta')
        const emailRow = emailRowRef.current
        const socials = gsap.utils.toArray('.contact__social-link', section)
        const signature = section.querySelector('.contact__signature')

        gsap.to(section.querySelector('.contact__header'), {
          y: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('.contact__title'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        })

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.querySelector('.contact__title'),
              start: 'top 80%',
              once: true,
            },
          })
          .fromTo(
            eyebrow,
            { autoAlpha: 0.4, y: 8, filter: 'blur(3px)' },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.42,
              ease: 'power3.out',
            },
          )
          .fromTo(
            headingLines,
            { autoAlpha: 0.35, yPercent: 115, filter: 'blur(5px)' },
            {
              immediateRender: false,
              autoAlpha: 1,
              yPercent: 0,
              filter: 'blur(0px)',
              duration: 0.68,
              stagger: 0.18,
              ease: 'power3.out',
              clearProps: 'transform,filter',
            },
            0.12,
          )
          .fromTo(
            supporting,
            { autoAlpha: 0.35, y: 18, filter: 'blur(3px)' },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform,filter',
            },
            0.55,
          )

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.querySelector('.contact__actions'),
              start: 'top 80%',
              once: true,
            },
          })
          .fromTo(
            actionLabels,
            { autoAlpha: 0.4, y: 8, filter: 'blur(3px)' },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.42,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,filter',
            },
          )
          .fromTo(
            cta,
            { autoAlpha: 0.35, y: 22 },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              duration: 0.62,
              ease: 'power3.out',
              clearProps: 'transform',
            },
          )
          .fromTo(
            emailRow,
            { autoAlpha: 0.35, y: 18 },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              duration: 0.56,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.22,
          )

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.querySelector('.contact__footer'),
              start: 'top 80%',
              once: true,
            },
          })
          .fromTo(
            socials,
            { autoAlpha: 0.35, y: 18, filter: 'blur(3px)' },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.56,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,filter',
            },
          )
          .fromTo(
            signature,
            { autoAlpha: 0.35, y: 16 },
            {
              immediateRender: false,
              autoAlpha: 1,
              y: 0,
              duration: 0.52,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.16,
          )

        const tickerTracks = gsap.utils.toArray(
          '.contact__ticker-track',
          section,
        )
        const tickerLoops = tickerTracks.map((track, index) =>
          gsap.fromTo(
            track,
            { xPercent: index === 0 ? 0 : -50 },
            {
              xPercent: index === 0 ? -50 : 0,
              duration: index === 0 ? 42 : 48,
              ease: 'none',
              repeat: -1,
              paused: true,
            },
          ),
        )

        ScrollTrigger.create({
          trigger: tickerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            tickerLoops.forEach((loop) => {
              if (isActive) loop.play()
              else loop.pause()
            })
          },
        })

        const codeMark = section.querySelector('.contact__code-mark')
        const codeMarkFloat = gsap.to(codeMark, {
          y: -2,
          duration: 3.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          paused: true,
        })

        ScrollTrigger.create({
          trigger: codeMark,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            if (isActive) codeMarkFloat.play()
            else codeMarkFloat.pause()
          },
        })
      },
      section,
    )

    motion.add(
      '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
      () => {
        const cta = ctaRef.current
        const inner = ctaInnerRef.current
        const arrow = ctaArrowRef.current
        if (!cta || !inner || !arrow) return undefined

        const moveX = gsap.quickTo(inner, 'x', {
          duration: 0.34,
          ease: 'power3.out',
        })
        const moveY = gsap.quickTo(inner, 'y', {
          duration: 0.34,
          ease: 'power3.out',
        })
        const arrowX = gsap.quickTo(arrow, 'x', {
          duration: 0.28,
          ease: 'power3.out',
        })
        const arrowY = gsap.quickTo(arrow, 'y', {
          duration: 0.28,
          ease: 'power3.out',
        })

        const handlePointerMove = (event) => {
          const bounds = cta.getBoundingClientRect()
          moveX((event.clientX - bounds.left - bounds.width / 2) * 0.025)
          moveY((event.clientY - bounds.top - bounds.height / 2) * 0.045)
        }
        const handlePointerEnter = () => {
          arrowX(6)
          arrowY(-6)
        }
        const handlePointerLeave = () => {
          moveX(0)
          moveY(0)
          arrowX(0)
          arrowY(0)
        }

        cta.addEventListener('pointermove', handlePointerMove)
        cta.addEventListener('pointerenter', handlePointerEnter)
        cta.addEventListener('pointerleave', handlePointerLeave)

        return () => {
          cta.removeEventListener('pointermove', handlePointerMove)
          cta.removeEventListener('pointerenter', handlePointerEnter)
          cta.removeEventListener('pointerleave', handlePointerLeave)
          moveX.tween?.kill()
          moveY.tween?.kill()
          arrowX.tween?.kill()
          arrowY.tween?.kill()
          gsap.set([inner, arrow], { x: 0, y: 0 })
        }
      },
      section,
    )

    return () => motion.revert()
  }, [])

  useLayoutEffect(() => {
    const status = copyStatusRef.current
    if (copyState === 'idle' || !status) return undefined

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        status,
        { autoAlpha: 0, y: 5 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.24,
          ease: 'power3.out',
        },
      )
    })

    return () => motion.revert()
  }, [copyState])

  useEffect(
    () => () => {
      window.clearTimeout(copyTimeoutRef.current)
    },
    [],
  )

  const handleCopyEmail = async () => {
    let nextState = 'copied'

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable')
      }

      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      nextState = 'error'
    }

    setCopyState(nextState)
    window.clearTimeout(copyTimeoutRef.current)
    copyTimeoutRef.current = window.setTimeout(
      () => setCopyState('idle'),
      2200,
    )
  }

  const copyFeedback =
    copyState === 'copied'
      ? 'EMAIL COPIED'
      : copyState === 'error'
        ? 'COPY FAILED · SELECT EMAIL MANUALLY'
        : ''

  return (
    <section
      aria-labelledby="contact-title"
      className="contact"
      id="contact"
      ref={sectionRef}
    >
      <header className="contact__header">
        <div>
          <p className="contact__eyebrow font-meta">05 / GET IN TOUCH</p>
          <h2 className="contact__title font-display" id="contact-title">
            <span className="contact__headline-line">
              <span className="contact__headline-line-inner">
                <span className="contact__headline-word">Have</span>{' '}
                <span className="contact__headline-word">an</span>{' '}
                <span className="contact__headline-word">idea?</span>
              </span>
            </span>
            <span className="contact__headline-line contact__headline-line--accent">
              <span className="contact__headline-line-inner">
                <span className="contact__headline-word">Let&apos;s</span>{' '}
                <span className="contact__headline-word">make</span>{' '}
                <span className="contact__headline-word">it</span>{' '}
                <span className="contact__headline-word">happen.</span>
              </span>
            </span>
          </h2>
        </div>
        <p className="contact__supporting">
          Got a project, an opportunity or an interesting idea? I&apos;m just
          one message away.
        </p>
      </header>

      <div className="contact__actions">
        <div className="contact__primary">
          <p className="contact__action-label font-meta">DIRECT / EMAIL</p>
          <a
            aria-label="Let's talk by email"
            className="contact__cta"
            href={mailtoHref}
            ref={ctaRef}
          >
            <span className="contact__cta-inner" ref={ctaInnerRef}>
              <span className="contact__cta-label font-display">LET&apos;S TALK</span>
              <span className="contact__cta-arrow" ref={ctaArrowRef}>
                <ArrowUpRight aria-hidden="true" size={32} strokeWidth={1.4} />
              </span>
            </span>
          </a>
        </div>

        <div className="contact__email-detail">
          <div className="contact__email-row" ref={emailRowRef}>
            <a
              aria-label={`Email ${CONTACT_EMAIL}`}
              className="contact__email-link"
              href={mailtoHref}
            >
              <Mail
                aria-hidden="true"
                className="contact__email-icon"
                size={20}
                strokeWidth={1.5}
              />
              <span className="contact__email-address">{CONTACT_EMAIL}</span>
            </a>
            <button
              aria-label={`Copy ${CONTACT_EMAIL} to clipboard`}
              className="contact__email-copy"
              onClick={handleCopyEmail}
              type="button"
            >
              <Copy
                aria-hidden="true"
                className="contact__copy-icon"
                size={16}
                strokeWidth={1.5}
              />
            </button>
          </div>
          {copyFeedback && (
            <span
              aria-live="polite"
              className={`contact__copy-feedback contact__copy-feedback--${copyState}`}
              ref={copyStatusRef}
              role="status"
            >
              {copyFeedback}
            </span>
          )}
        </div>
      </div>

      <div className="contact__ticker" ref={tickerRef}>
        <p className="sr-only">
          Available for creative work. Let&apos;s create something meaningful.
        </p>
        {tickerLines.map((line, index) => (
          <div
            aria-hidden="true"
            className={`contact__ticker-lane contact__ticker-lane--${line.id}`}
            key={line.id}
          >
            <div className="contact__ticker-track">
              {[0, 1].map((group) => (
                <div className="contact__ticker-group" key={group}>
                  {[0, 1, 2].map((repeat) => (
                    <span className="contact__ticker-unit" key={repeat}>
                      <span className="contact__ticker-phrase">{line.text}</span>
                      <span className="contact__ticker-separator">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div aria-hidden="true" className="contact__ticker-static">
          <span>AVAILABLE FOR CREATIVE WORK</span>
          <span>LET&apos;S CREATE SOMETHING MEANINGFUL</span>
        </div>
      </div>

      <footer className="contact__footer">
        <div className="contact__signature">
          <span aria-hidden="true" className="contact__code-mark font-meta">
            &lt;/&gt;
          </span>
          <span aria-hidden="true" className="contact__signature-rule" />
        </div>

        <nav aria-label="Social profiles" className="contact__socials">
          {contactSocialLinks.map((link) => (
            <a
              className="contact__social-link"
              href={link.href}
              key={link.label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <BrandIcon
                className="contact__social-icon"
                icon={link.icon}
              />
              <span className="sr-only">{link.label}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="contact__social-arrow"
                size={17}
                strokeWidth={1.5}
              />
            </a>
          ))}
        </nav>
      </footer>
    </section>
  )
}

export default Contact
