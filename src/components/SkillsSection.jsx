import './SkillsSection.css'

function SkillsSection({ skills }) {
  return (
    <section id="skills" className="skills section-pad" aria-labelledby="skills-title">
      <div className="section-heading skills-heading">
        <p className="eyebrow"><span /> Capabilities</p>
        <h2 id="skills-title">Tools I use to build.</h2>
      </div>
      <div className="skill-list">
        {skills.map((skill, index) => (
          <article className="skill-row" key={skill.name}>
            <span className="skill-index">0{index + 1}</span>
            <h3>{skill.name}</h3>
            <p>{skill.detail}</p>
            <span className="skill-level">{skill.level}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
