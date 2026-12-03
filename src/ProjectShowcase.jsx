import { useEffect, useRef, useState } from 'react'
import './ProjectShowcase.css'

const ArrowIcon = ({ direction = 'right' }) => (
  <img
    className={`showcase-arrow showcase-arrow--${direction}`}
    src="/right-arrow.png"
    alt=""
    aria-hidden="true"
  />
)

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

const PlayIcon = ({ paused }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {paused ? <path d="m8 5 11 7-11 7z" /> : <path d="M8 5v14M16 5v14" />}
  </svg>
)

function ProjectShowcase({ projects }) {
  const [activeProject, setActiveProject] = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const activeScreenshots = activeProject?.screenshots ?? []

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches)

    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!activeProject || !dialog) return undefined

    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [activeProject])

  useEffect(() => {
    if (!activeProject || paused || reducedMotion || activeScreenshots.length < 2) return undefined

    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % activeScreenshots.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [activeProject, activeScreenshots.length, paused, reducedMotion])

  const openProject = (project) => {
    setActiveSlide(0)
    setPaused(false)
    setActiveProject(project)
  }

  const closeProject = () => setActiveProject(null)

  const changeSlide = (offset) => {
    setActiveSlide((currentSlide) => (
      (currentSlide + offset + activeScreenshots.length) % activeScreenshots.length
    ))
    setPaused(true)
  }

  const selectSlide = (index) => {
    setActiveSlide(index)
    setPaused(true)
  }

  return (
    <>
      <div className="projects-grid">
        {projects.map((project) => {
          const titleId = `project-title-${project.number}`
          const descriptionId = `project-description-${project.number}`

          return (
            <article className="project-card" key={project.name}>
              <div className="project-card__image-wrap">
                <img
                  className="project-card__image"
                  src={project.screenshots[0]}
                  alt=""
                  loading="lazy"
                />
                <span className="project-card__image-index">{project.number} / {String(projects.length).padStart(2, '0')}</span>
                <span className="project-card__image-action">
                  {project.screenshots.length} views <ArrowIcon />
                </span>
              </div>

              <div className="project-card__content">
                <div className="project-card__heading">
                  <h3 id={titleId}>{project.name}</h3>
                  <span>{project.label}</span>
                </div>
                <p id={descriptionId} className="project-card__description">{project.description}</p>
                <ul className="project-card__tags" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>

              <button
                className="project-card__trigger"
                type="button"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                onClick={() => openProject(project)}
              >
                <span className="sr-only">Open project preview</span>
              </button>
            </article>
          )
        })}
      </div>

      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby={activeProject ? `dialog-title-${activeProject.number}` : undefined}
        onCancel={(event) => {
          event.preventDefault()
          closeProject()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject()
        }}
      >
        {activeProject && (
          <div className="project-dialog__layout">
            <section className="project-dialog__gallery" aria-label={`${activeProject.name} screenshots`}>
              <div className="project-dialog__gallery-topline">
                <span>{activeProject.number} / PROJECT VIEW</span>
                <button
                  className="project-dialog__close"
                  type="button"
                  aria-label="Close project preview"
                  ref={closeButtonRef}
                  onClick={closeProject}
                >
                  <CloseIcon />
                </button>
              </div>

              <div
                className="project-dialog__stage"
                onPointerEnter={() => setPaused(true)}
                onFocusCapture={() => setPaused(true)}
              >
                <img
                  key={activeScreenshots[activeSlide]}
                  className="project-dialog__image"
                  src={activeScreenshots[activeSlide]}
                  alt={`${activeProject.name}: ${activeProject.label}, screenshot ${activeSlide + 1}`}
                />
                {activeScreenshots.length > 1 && (
                  <>
                    <button
                      className="project-dialog__step project-dialog__step--previous"
                      type="button"
                      aria-label="Previous screenshot"
                      onClick={() => changeSlide(-1)}
                    >
                      <ArrowIcon direction="left" />
                    </button>
                    <button
                      className="project-dialog__step project-dialog__step--next"
                      type="button"
                      aria-label="Next screenshot"
                      onClick={() => changeSlide(1)}
                    >
                      <ArrowIcon />
                    </button>
                  </>
                )}
              </div>

              {activeScreenshots.length > 1 && (
                <div
                  className="project-dialog__gallery-controls"
                  onPointerEnter={() => setPaused(true)}
                  onFocusCapture={() => setPaused(true)}
                >
                  <div className="project-dialog__pagination" aria-label="Choose screenshot">
                    {activeScreenshots.map((screenshot, index) => (
                      <button
                        className={index === activeSlide ? 'is-active' : ''}
                        key={screenshot}
                        type="button"
                        aria-label={`Show screenshot ${index + 1}`}
                        aria-pressed={index === activeSlide}
                        onClick={() => selectSlide(index)}
                      />
                    ))}
                  </div>
                  <span className="project-dialog__count">{String(activeSlide + 1).padStart(2, '0')} / {String(activeScreenshots.length).padStart(2, '0')}</span>
                  <button
                    className="project-dialog__playback"
                    type="button"
                    aria-label={paused ? 'Play automatic slideshow' : 'Pause automatic slideshow'}
                    aria-pressed={paused}
                    onClick={() => setPaused((wasPaused) => !wasPaused)}
                  >
                    <PlayIcon paused={paused} />
                    <span>{paused ? 'Play' : 'Pause'}</span>
                  </button>
                </div>
              )}
            </section>

            <aside className="project-dialog__details">
              <div className="project-dialog__eyebrow">
                <span>{activeProject.label}</span>
                <span>{activeProject.number} / {String(projects.length).padStart(2, '0')}</span>
              </div>
              <h2 id={`dialog-title-${activeProject.number}`}>{activeProject.name}</h2>
              <p className="project-dialog__description">{activeProject.description}</p>

              <div className="project-dialog__detail-block">
                <h3>My contribution</h3>
                <p>{activeProject.contribution}</p>
              </div>
              <div className="project-dialog__detail-block">
                <h3>Project focus</h3>
                <p>{activeProject.focus}</p>
              </div>

              <div className="project-dialog__tech-block">
                <h3>Built with</h3>
                <ul className="project-card__tags">
                  {activeProject.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>

              <div className="project-dialog__links">
                {activeProject.live && (
                  <a className="button button-dark" href={activeProject.live} target="_blank" rel="noreferrer">
                    View live project <ArrowIcon />
                  </a>
                )}
                {activeProject.source && (
                  <a className="project-dialog__source" href={activeProject.source} target="_blank" rel="noreferrer">
                    Source code <ArrowIcon />
                  </a>
                )}
                {!activeProject.live && !activeProject.source && (
                  <span className="project-dialog__unavailable">Public links coming soon</span>
                )}
              </div>
            </aside>
          </div>
        )}
      </dialog>
    </>
  )
}

export default ProjectShowcase