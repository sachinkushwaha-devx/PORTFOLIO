import { useLayoutEffect, useRef } from 'react'
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BrandIcon from '../common/BrandIcon.jsx'
import { CONTACT_EMAIL, contactSocialLinks } from '../../data/contact.js'
import './SiteFooter.css'

const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'My Toolkit', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function SiteFooter({ lenisRef }) {
  const footerRef = useRef(null)
  const currentYear = new Date().getFullYear()

  useLayoutEffect(() => {
    const footer = footerRef.current
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const identity = footer.querySelector('.site-footer__identity')
      const eyebrows = gsap.utils.toArray('.site-footer__eyebrow', footer)
      const name = footer.querySelector('.site-footer__name')
      const tagline = gsap.utils.toArray(
        '.site-footer__tagline-word',
        footer,
      )
      const supporting = footer.querySelector('.site-footer__supporting')
      const rule = footer.querySelector('.site-footer__signature-rule')
      const links = gsap.utils.toArray('.site-footer__nav-link', footer)
      const socials = gsap.utils.toArray('.site-footer__social-link', footer)
      const bottom = footer.querySelector('.site-footer__bottom')

      gsap.to(identity, {
        y: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: name,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })

      gsap
        .timeline({
          scrollTrigger: {
            trigger: footer,
            start: 'top 82%',
            once: true,
          },
        })
        .fromTo(
          eyebrows,
          { autoAlpha: 0.4, y: 8, filter: 'blur(3px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.42,
            stagger: 0.1,
            ease: 'power3.out',
          },
        )
        .fromTo(
          name,
          { autoAlpha: 0, y: 18, filter: 'blur(4px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.56,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
          0.12,
        )
        .fromTo(
          tagline,
          { autoAlpha: 0, yPercent: 105, filter: 'blur(3px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            yPercent: 0,
            filter: 'blur(0px)',
            duration: 0.48,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
          0.2,
        )
        .fromTo(
          supporting,
          { autoAlpha: 0.4, y: 10, filter: 'blur(3px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.48,
            ease: 'power3.out',
          },
          0.35,
        )
        .fromTo(
          rule,
          { scaleX: 0 },
          {
            immediateRender: false,
            scaleX: 1,
            duration: 0.52,
            ease: 'power3.out',
          },
          0.28,
        )
        .fromTo(
          links,
          { autoAlpha: 0, y: 8 },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.045,
            ease: 'power3.out',
          },
          0.2,
        )
        .fromTo(
          socials,
          { autoAlpha: 0, y: 8 },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.3,
        )
        .fromTo(
          bottom,
          { autoAlpha: 0 },
          {
            immediateRender: false,
            autoAlpha: 1,
            duration: 0.36,
            ease: 'power3.out',
          },
          0.42,
        )
    })

    return () => motion.revert()
  }, [])

  const handleSectionNavigation = (event, href) => {
    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    if (lenisRef.current) lenisRef.current.scrollTo(target)
    else target.scrollIntoView()
  }

  const handleBackToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0)
    else window.scrollTo(0, 0)
  }

  return (
    <footer
      aria-labelledby="site-footer-name"
      className="site-footer"
      ref={footerRef}
    >
      <div className="site-footer__masthead">
        <div className="site-footer__identity">
          <p className="site-footer__eyebrow font-meta">
            WEB DEVELOPER / UTTAR PRADESH, INDIA
          </p>
          <h2 className="site-footer__name font-display" id="site-footer-name">
            Sachin <span>Kushwaha<span aria-hidden="true">.</span></span>
          </h2>
        </div>

        <div className="site-footer__signature">
          <p className="site-footer__eyebrow font-meta">A PERSONAL SIGNATURE</p>
          <p className="site-footer__tagline font-display">
            <span className="site-footer__tagline-word">BUILD.</span>
            <span className="site-footer__tagline-word">CREATE.</span>
            <span className="site-footer__tagline-word site-footer__tagline-word--accent">
              REPEAT.
            </span>
          </p>
          <p className="site-footer__supporting">
            Designed and developed with curiosity.
          </p>
          <span aria-hidden="true" className="site-footer__signature-rule" />
        </div>
      </div>

      <div className="site-footer__main">
        <nav aria-label="Footer navigation" className="site-footer__navigation">
          <p className="site-footer__eyebrow font-meta">EXPLORE</p>
          <ul className="site-footer__nav-list">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="site-footer__nav-link font-meta"
                  href={link.href}
                  onClick={(event) =>
                    handleSectionNavigation(event, link.href)
                  }
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="site-footer__nav-arrow"
                    size={15}
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Social and email links" className="site-footer__socials">
          <p className="site-footer__eyebrow font-meta">CONNECT</p>
          <div className="site-footer__social-list">
            {contactSocialLinks.map((link) => (
              <a
                className="site-footer__social-link font-meta"
                href={link.href}
                key={link.label}
                rel="noopener noreferrer"
                target="_blank"
              >
                <BrandIcon
                  className="site-footer__social-icon"
                  icon={link.icon}
                />
                <span>{link.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="site-footer__social-arrow"
                  size={14}
                  strokeWidth={1.5}
                />
              </a>
            ))}
            <a
              className="site-footer__social-link font-meta"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              <Mail
                aria-hidden="true"
                className="site-footer__social-icon"
                size={16}
                strokeWidth={1.5}
              />
              <span>Email</span>
              <ArrowUpRight
                aria-hidden="true"
                className="site-footer__social-arrow"
                size={14}
                strokeWidth={1.5}
              />
            </a>
          </div>
        </nav>

        <button
          className="site-footer__top-button font-meta"
          onClick={handleBackToTop}
          type="button"
        >
          <span>BACK TO TOP</span>
          <ArrowUp
            aria-hidden="true"
            className="site-footer__top-arrow"
            size={17}
            strokeWidth={1.5}
          />
        </button>
      </div>

      <div className="site-footer__bottom font-meta">
        <p>
          © <time dateTime={String(currentYear)}>{currentYear}</time> Sachin
          Kushwaha.
        </p>
        <p className="site-footer__location">Uttar Pradesh, India</p>
        <span aria-hidden="true" className="site-footer__monogram">
          S / K
        </span>
      </div>
    </footer>
  )
}

export default SiteFooter
