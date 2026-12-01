import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BrandIcon from '../../components/common/BrandIcon.jsx'
import { skillGroups } from '../../data/skills.js'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

const ribbonWords = ['BUILD', 'DESIGN', 'DEVELOP', 'EXPERIMENT', 'CREATE']
const ribbonLanes = ['forward', 'reverse']

/* Brand colors that are too dark for a dark background get skipped
   so the CSS fallback (--accent) kicks in automatically. */
function visibleBrandColor(hex) {
  const r = parseInt(hex.slice(0, 2), 16) / 255
  const g = parseInt(hex.slice(2, 4), 16) / 255
  const b = parseInt(hex.slice(4, 6), 16) / 255
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.18 ? `#${hex}` : undefined
}

function Skills() {
  const sectionRef = useRef(null)
  const ribbonRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = section.querySelector('.skills__title')
      const eyebrow = section.querySelector('.skills__eyebrow')
      const supporting = section.querySelector('.skills__supporting')
      const groups = gsap.utils.toArray('.skills__group', section)
      const technologies = gsap.utils.toArray(
        '.skills__technology',
        section,
      )
      const icons = gsap.utils.toArray(
        '.skills__technology-icon-svg',
        section,
      )

      gsap.to(section.querySelector('.skills__header'), {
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
            trigger: section,
            start: 'top 78%',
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
          heading,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            y: 20,
            filter: 'blur(4px)',
          },
          {
            immediateRender: false,
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            ease: 'power3.out',
          },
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
          0.16,
        )
        .fromTo(
          groups,
          { autoAlpha: 0, y: 18, filter: 'blur(3px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.55,
            stagger: 0.09,
            ease: 'power3.out',
          },
          0.12,
        )
        .fromTo(
          technologies,
          { autoAlpha: 0, y: 12, filter: 'blur(2px)' },
          {
            immediateRender: false,
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.42,
            stagger: 0.035,
            ease: 'power3.out',
          },
          0.24,
        )
        .fromTo(
          icons,
          { autoAlpha: 0, scale: 0.76, rotation: -7 },
          {
            immediateRender: false,
            autoAlpha: 1,
            scale: 1,
            rotation: 0,
            duration: 0.42,
            stagger: 0.025,
            ease: 'power3.out',
          },
          0.3,
        )

      const ribbonLoops = gsap
        .utils
        .toArray('.skills__ribbon-track', section)
        .map((track, index) =>
          gsap.fromTo(
            track,
            { xPercent: index === 0 ? 0 : -50 },
            {
              xPercent: index === 0 ? -50 : 0,
              duration: index === 0 ? 38 : 43,
              ease: 'none',
              repeat: -1,
              paused: true,
            },
          ),
        )

      ScrollTrigger.create({
        trigger: ribbonRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => {
          ribbonLoops.forEach((loop) => {
            if (isActive) loop.play()
            else loop.pause()
          })
        },
      })
    }, section)

    return () => motion.revert()
  }, [])

  return (
    <section
      aria-labelledby="skills-title"
      className="skills"
      id="skills"
      ref={sectionRef}
    >
      <header className="skills__header">
        <div>
          <p className="skills__eyebrow font-meta">04 / MY TOOLKIT</p>
          <h2 className="skills__title font-display" id="skills-title">
            Things I build <span>with.</span>
          </h2>
        </div>
        <p className="skills__supporting">
          My current technology stack — always evolving.
        </p>
      </header>

      <div className="skills__groups">
        {skillGroups.map((group) => (
          <section
            aria-labelledby={`skills-group-${group.id}`}
            className={`skills__group skills__group--${group.id}`}
            key={group.id}
          >
            <header className="skills__group-header">
              <h3
                className="skills__group-title font-meta"
                id={`skills-group-${group.id}`}
              >
                {group.label}
              </h3>
              <span className="skills__group-count font-meta">
                {String(group.technologies.length).padStart(2, '0')}
              </span>
            </header>
            <ul className="skills__technology-grid">
              {group.technologies.map((technology) => (
                <li
                  className="skills__technology"
                  key={technology.name}
                  style={{
                    '--brand-color': visibleBrandColor(technology.icon.hex),
                  }}
                >
                  <span aria-hidden="true" className="skills__technology-icon">
                    <BrandIcon
                      className="skills__technology-icon-svg"
                      icon={technology.icon}
                    />
                  </span>
                  <span className="skills__technology-name font-display">
                    {technology.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="skills__ribbon-stage" ref={ribbonRef}>
        <p className="sr-only">
          Build, design, develop, experiment, create.
        </p>
        {ribbonLanes.map((direction) => (
          <div
            aria-hidden="true"
            className={`skills__ribbon-lane skills__ribbon-lane--${direction}`}
            key={direction}
          >
            <div className="skills__ribbon-track">
              {[0, 1].map((copy) => (
                <div className="skills__ribbon-group" key={copy}>
                  {ribbonWords.map((word, index) => (
                    <span className="skills__ribbon-item" key={word}>
                      <span
                        className={
                          index % 2 === 0
                            ? 'skills__ribbon-word'
                            : 'skills__ribbon-word skills__ribbon-word--accent'
                        }
                      >
                        {word}
                      </span>
                      <span className="skills__ribbon-separator">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
        <p aria-hidden="true" className="skills__ribbon-static">
          {ribbonWords.map((word, index) => (
            <span
              className={
                index % 2 === 0
                  ? 'skills__ribbon-word'
                  : 'skills__ribbon-word skills__ribbon-word--accent'
              }
              key={word}
            >
              {word}
              {index < ribbonWords.length - 1 && (
                <span className="skills__ribbon-separator"> · </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

export default Skills