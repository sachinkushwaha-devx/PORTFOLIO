import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

function About() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = section.querySelector('.about__title')
      const monogram = section.querySelector('.about__monogram')
      const paragraphs = gsap.utils.toArray('.about__copy p', section)
      const details = gsap.utils.toArray(
        '.about__meta-row, .about__education',
        section,
      )
      const accent = section.querySelector('.about__accent-line')

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        })
        .fromTo(
          heading,
          { clipPath: 'inset(0% 0% 100% 0%)', y: 22 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
          },
        )
        .fromTo(
          monogram,
          { autoAlpha: 0, scale: 0.94, y: 10 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          0.12,
        )
        .fromTo(
          paragraphs,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.12,
            ease: 'power3.out',
          },
          0.18,
        )
        .fromTo(
          details,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.28,
        )
        .fromTo(
          accent,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.58, ease: 'power3.out' },
          0.4,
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
            Beyond the <span>code.</span>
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
