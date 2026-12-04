import './ProjectsSection.css'
import ProjectShowcase from '../ProjectShowcase.jsx'

function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="projects section-pad" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="eyebrow"><span /> Selected work</p>
        <h2 id="projects-title">Projects i built during<br /> my journey.</h2>
      </div>
      <ProjectShowcase projects={projects} />
    </section>
  )
}

export default ProjectsSection
