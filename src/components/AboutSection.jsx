import './AboutSection.css'
import Arrow from './Arrow.jsx'

function AboutSection() {
  return (
    <section id="about" className="about section-pad" aria-labelledby="about-title">
      <div className="about-heading">
        <p className="eyebrow eyebrow-light"><span /> About</p>
        <h2 id="about-title">Curious by nature.<br />Precise by practice.</h2>
      </div>
      <div className="about-copy">
        <p className="about-lead">
          I'm passionate about turning ideas and designs into functional digital experiences.
        </p>
        <p>
          I enjoy solving problems, exploring new technologies and building practical solutions. My approach combines clean code, continuous learning and attention to detail—because a polished interface should also feel clear and dependable underneath.
        </p>
        <a className="text-link text-link-light" href="#contact">More about working together <Arrow /></a>
      </div>
    </section>
  )
}

export default AboutSection
