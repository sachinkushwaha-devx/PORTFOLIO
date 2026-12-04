import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { gsap } from 'gsap'
import BrandIcon from '../../components/common/BrandIcon.jsx'
import { projects } from '../../data/projects.js'
import './Projects.css'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const projectStack = (project) =>
  project.technologies.map(({ name }) => name).join(' / ')

function ProjectRow({
  project,
  activeProject,
  motionContext,
  onOpen,
  stackOrder,
}) {
  const animateRow = (event, active) => {
    if (
      prefersReducedMotion() ||
      (event.type.startsWith('pointer') && event.pointerType === 'touch') ||
      (event.type === 'focus' &&
        !event.currentTarget.matches(':focus-visible'))
    ) {
      return
    }

    const row = event.currentTarget
    const title = row.querySelector('.project-row__title')
    const arrow = row.querySelector('.project-row__arrow')

    motionContext.current?.add(() => {
      gsap.to(title, {
        x: active ? -4 : 0,
        duration: 0.3,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      gsap.to(arrow, {
        x: active ? 4 : 0,
        y: active ? -4 : 0,
        rotation: active ? 12 : 0,
        duration: 0.3,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    })
  }

  return (
    <li className="projects__item" style={{ zIndex: stackOrder }}>
      <div className="projects__card">
        <button
          aria-expanded={activeProject?.number === project.number}
          aria-haspopup="dialog"
          aria-label={`Explore project ${project.number}: ${project.name}`}
          className="project-row__trigger"
          onBlur={(event) => animateRow(event, false)}
          onClick={(event) => onOpen(project, event.currentTarget)}
          onFocus={(event) => animateRow(event, true)}
          onPointerEnter={(event) => animateRow(event, true)}
          onPointerLeave={(event) => animateRow(event, false)}
          type="button"
        >
          <span className="project-row__number font-meta">{project.number}</span>
          <span className="project-row__content">
            <span
              aria-level="3"
              className="project-row__title font-display"
              role="heading"
            >
              {project.name}
            </span>
            <span className="project-row__metadata">
              <span className="project-row__meta-item">
                <span className="project-row__meta-label font-meta">CATEGORY</span>
                <span className="project-row__meta-value">{project.category}</span>
              </span>
              <span className="project-row__meta-item">
                <span className="project-row__meta-label font-meta">TECH STACK</span>
                <span className="project-row__meta-value">{projectStack(project)}</span>
              </span>
            </span>
          </span>
          <span className="project-row__action font-meta">
            <span className="project-row__explore">EXPLORE</span>
            <ArrowUpRight
              aria-hidden="true"
              className="project-row__arrow"
              size={22}
              strokeWidth={1.5}
            />
          </span>
        </button>
      </div>
    </li>
  )
}

function ProjectDetail({
  project,
  layerRef,
  panelRef,
  closeButtonRef,
  contentRef,
  onClose,
}) {
  return (
    <div
      className="project-detail"
      onClick={(event) => {
        if (event.target === event.currentTarget.firstElementChild) onClose()
      }}
      ref={layerRef}
    >
      <div aria-hidden="true" className="project-detail__backdrop" />
      <section
        aria-labelledby="project-detail-title"
        aria-modal="true"
        className="project-detail__panel"
        ref={panelRef}
        role="dialog"
      >
        <header className="project-detail__header">
          <span className="project-detail__label font-meta">
            PROJECT / {project.number}
          </span>
          <button
            aria-label="Close project details"
            className="project-detail__close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <X aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </header>

        <div className="project-detail__content" ref={contentRef}>
          <p className="project-detail__category font-meta">{project.category}</p>
          <h2 className="project-detail__title font-display" id="project-detail-title">
            {project.name}
          </h2>
          <p className="project-detail__description">{project.description}</p>

          <a
            className="project-detail__demo font-meta"
            href={project.liveUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span>VIEW LIVE PROJECT</span>
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
          </a>

          <dl className="project-detail__facts">
            <div>
              <dt className="font-meta">CATEGORY</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt className="font-meta">TECH STACK</dt>
              <dd className="project-detail__stack">
                <div className="project-detail__technologies">
                  {project.technologies.map((technology) => (
                    <span
                      className="project-detail__technology"
                      key={technology.name}
                    >
                      <BrandIcon icon={technology.icon} />
                      <span>{technology.name}</span>
                    </span>
                  ))}
                </div>
                <div className="project-detail__deployment">
                  <span className="project-detail__deployment-label font-meta">
                    DEPLOYMENT
                  </span>
                  <div className="project-detail__deployment-list">
                    {project.deployments.map((deployment) => (
                      <span
                        className="project-detail__deployment-item"
                        key={deployment.name}
                      >
                        <BrandIcon icon={deployment.icon} />
                        <span>{deployment.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  )
}

function Projects() {
  const sectionRef = useRef(null)
  const motionContext = useRef(null)
  const detailRef = useRef(null)
  const panelRef = useRef(null)
  const contentRef = useRef(null)
  const closeButtonRef = useRef(null)
  const detailTimelineRef = useRef(null)
  const activeProjectRef = useRef(null)
  const triggerRef = useRef(null)
  const closeProjectRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)

  useLayoutEffect(() => {
    const hoverContext = gsap.context(() => {}, sectionRef)
    const media = gsap.matchMedia()
    motionContext.current = hoverContext

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const eyebrow = sectionRef.current.querySelector('.projects__eyebrow')
      const heading = sectionRef.current.querySelector('.projects__title')
      const headingLines = gsap.utils.toArray(
        '.motion-text-inner',
        heading,
      )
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
          headingLines,
          { yPercent: 115, autoAlpha: 0.35, filter: 'blur(5px)' },
          {
            immediateRender: false,
            yPercent: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.72,
            stagger: 0.17,
            ease: 'power3.out',
            clearProps: 'transform,filter',
          },
          0.12,
        )
    })

    media.add(
      '(min-width: 64rem) and (prefers-reduced-motion: no-preference)',
      () => {
        const rows = gsap.utils.toArray('.projects__item', sectionRef.current)

        rows.forEach((row, index) => {
          const card = row.querySelector('.projects__card')
          gsap
            .timeline({
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(card, {
              y: () => row.offsetHeight,
              rotation: index === 0 ? 2 : 5,
              duration: 0.5,
              ease: 'none',
            })
            .to(card, {
              y: 0,
              rotation: 0,
              duration: 0.5,
              ease: 'none',
            })
        })
      },
    )

    return () => {
      media.revert()
      hoverContext.revert()
      motionContext.current = null
    }
  }, [])

  useLayoutEffect(() => {
    if (!activeProject) return undefined

    const layer = detailRef.current
    const panel = panelRef.current
    const content = contentRef.current
    const previousOverflow = {
      html: document.documentElement.style.overflow,
      body: document.body.style.overflow,
    }
    const footerShell = sectionRef.current.closest('.site-layout')?.querySelector(
      '.site-footer-shell',
    )
    const backgroundElements = [
      ...Array.from(sectionRef.current.parentElement.children).filter(
        (element) => element !== sectionRef.current,
      ),
      ...Array.from(sectionRef.current.children).filter(
        (element) => element !== layer,
      ),
      ...(footerShell ? [footerShell] : []),
    ]
    const background = backgroundElements.map((element) => ({
      element,
      inert: element.inert,
    }))

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const context = gsap.context(() => {
      gsap.set(layer, { autoAlpha: 1, pointerEvents: 'auto' })
      background.forEach(({ element }) => {
        element.inert = true
      })

      if (prefersReducedMotion()) {
        gsap.set(panel, { clipPath: 'inset(0% 0% 0% 0%)' })
        gsap.set(content, { autoAlpha: 1, y: 0 })
        return
      }

      const timeline = gsap
        .timeline({
          paused: true,
          onReverseComplete: () => {
            activeProjectRef.current = null
            setActiveProject(null)
          },
        })
        .fromTo(
          layer.querySelector('.project-detail__backdrop'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.32, ease: 'power2.out' },
          0,
        )
        .fromTo(
          panel,
          { clipPath: 'inset(0% 0% 0% 100%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.6,
            ease: 'power4.inOut',
          },
          0,
        )
        .fromTo(
          content,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' },
          0.2,
        )

      detailTimelineRef.current = timeline
      timeline.play()
    }, layer)

    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      detailTimelineRef.current?.kill()
      detailTimelineRef.current = null
      context.revert()
      background.forEach(({ element, inert }) => {
        element.inert = inert
      })
      document.documentElement.style.overflow = previousOverflow.html
      document.body.style.overflow = previousOverflow.body
      triggerRef.current?.focus()
    }
  }, [activeProject])

  useEffect(() => {
    if (!activeProject) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeProjectRef.current?.()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll(
        'button:not([disabled]):not([tabindex="-1"]), a[href]',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeProject])

  const openProject = (project, trigger) => {
    if (activeProjectRef.current) return
    activeProjectRef.current = project
    triggerRef.current = trigger
    setActiveProject(project)
  }

  const closeProject = () => {
    if (!activeProjectRef.current) return

    if (prefersReducedMotion() || !detailTimelineRef.current) {
      activeProjectRef.current = null
      setActiveProject(null)
      return
    }

    detailTimelineRef.current.reverse()
  }
  closeProjectRef.current = closeProject

  return (
    <section
      aria-labelledby="projects-title"
      className="projects"
      id="work"
      ref={sectionRef}
    >
      <header className="projects__header">
        <p className="projects__eyebrow font-meta">WORK / 02 PROJECTS</p>
        <h2 className="projects__title font-display" id="projects-title">
          <span className="motion-text-line">
            <span className="motion-text-inner">Selected</span>
          </span>
          <span className="motion-text-line projects__title-line--accent">
            <span className="motion-text-inner">work.</span>
          </span>
        </h2>
      </header>

      <ul className="projects__list">
        {projects.map((project, index) => (
          <ProjectRow
            activeProject={activeProject}
            key={project.number}
            motionContext={motionContext}
            onOpen={openProject}
            project={project}
            stackOrder={projects.length - index}
          />
        ))}
      </ul>

      {activeProject && (
        <ProjectDetail
          closeButtonRef={closeButtonRef}
          contentRef={contentRef}
          layerRef={detailRef}
          onClose={closeProject}
          panelRef={panelRef}
          project={activeProject}
        />
      )}
    </section>
  )
}

export default Projects
