import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

function About() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const eyebrow = section.querySelector('.about__eyebrow')
      const heading = section.querySelector('.about__title')
      const headingWords = gsap.utils.toArray(
        '.motion-text-inner',
        heading,
      )
      const monogram = section.querySelector('.about__monogram')
      const paragraphs = gsap.utils.toArray('.about__copy p', section)
      const details = gsap.utils.toArray(
        '.about__meta-row, .about__education',
        section,
      )
      const accent = section.querySelector('.about__accent-line')

      gsap.to(heading, {
        y: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: heading,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })

      gsap
        .timeline({
          scrollTrigger: {
            trigger: heading,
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
          headingWords,
          { yPercent: 115, autoAlpha: 0.35, filter: 'blur(5px)' },
          {
            immediateRender: false,
            yPercent: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.66,
            stagger: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
          0.12,
        )
        .fromTo(
          monogram,
          { autoAlpha: 0.35, y: 12 },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.2,
        )
        .fromTo(
          accent,
          { scaleX: 0 },
          {
            immediateRender: false,
            scaleX: 1,
            duration: 0.58,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.34,
        )

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector('.about__copy'),
            start: 'top 80%',
            once: true,
          },
        })
        .fromTo(
          paragraphs,
          { autoAlpha: 0.35, y: 24, filter: 'blur(4px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.62,
            stagger: 0.18,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
        )

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector('.about__details'),
            start: 'top 80%',
            once: true,
          },
        })
        .fromTo(
          details,
          { autoAlpha: 0.35, y: 18, filter: 'blur(3px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.52,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
        )
    })

    return () => media.revert()
  }, [])

  return (
    <section
      aria-labelledby="about-title"
      className="about"
      id="about"
      ref={sectionRef}
    >
      <div className="about__masthead">
        <div className="about__heading-group">
          <p className="about__eyebrow font-meta">03 / ABOUT ME</p>
          <h2 className="about__title font-display" id="about-title">
            <span className="motion-text-word">
              <span className="motion-text-inner">Beyond</span>
            </span>{' '}
            <span className="motion-text-word">
              <span className="motion-text-inner">the</span>
            </span>{' '}
            <span className="motion-text-word about__title-word--accent">
              <span className="motion-text-inner">code.</span>
            </span>
          </h2>
        </div>

        <div aria-hidden="true" className="about__mark">
          <span className="about__monogram font-display">SK</span>
          <span className="about__accent-line" />
        </div>
      </div>

      <div className="about__content">
        <div className="about__copy">
          <p>
            I&apos;m Sachin Kushwaha, Computer Science student passionate about
            building modern, responsive and interactive web applications.
          </p>
          <p>
            I enjoy turning ideas into practical digital experiences and
            continuously improving my frontend and backend development skills.
          </p>
        </div>

        <div className="about__details">
          <dl className="about__metadata">
            <div className="about__meta-row">
              <dt className="font-meta">ROLE</dt>
              <dd>Web Developer</dd>
            </div>
            <div className="about__meta-row">
              <dt className="font-meta">LOCATION</dt>
              <dd>Uttar Pradesh, India</dd>
            </div>
          </dl>

          <section
            aria-labelledby="about-education-title"
            className="about__education"
          >
            <p className="about__education-label font-meta">EDUCATION</p>
            <h3 className="about__degree font-display" id="about-education-title">
              B.Tech in Computer Science &amp; Engineering
            </h3>
            <p className="about__institution">AKTU</p>
            <div className="about__duration">
              <span className="font-meta">DURATION</span>
              <p>
                <time dateTime="2024">2024</time>
                <span>to</span>
                <time dateTime="2028">2028</time>
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}

export default About
