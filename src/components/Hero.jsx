import Arrow from './Arrow.jsx'
import './Hero.css'

function Hero() {
  return (
    <>
      <section className="hero section-pad" aria-labelledby="hero-title">
        <div className="hero-heading">
          <p className="hero-kicker">Hello, I'm</p>
          <h1 id="hero-title">Olajire Basit</h1>
          <p className="hero-specialization">
            Frontend &amp; Web Developer creating practical, responsive digital experiences.
          </p>
        </div>

        <div className="hero-composition">
          <div className="hero-detail hero-detail-left">
            <h2>Specialization</h2>
            <p>Frontend &amp; Web Development</p>
            <h2>Availability</h2>
            <p><span className="availability-dot" /> Open 24/7</p>
          </div>

          <div className="hero-portrait" aria-label="Portrait of Olajire Basit">
            <img src={`${import.meta.env.BASE_URL}Basit.PNG`} alt="Olajire Basit" />
          </div>

          <div className="hero-detail hero-detail-right">
            <h2>Focus</h2>
            <p>Modern Web Interfaces</p>
            <h2>Location</h2>
            <p>Lagos, Nigeria</p>
          </div>
        </div>
      </section>

      <div className="hero-original">
        <div className="hero-original-copy">
          <p className="eyebrow"><span /> Web developer · Lagos, Nigeria</p>
          <h1>I turn ideas into<br /><em>functional</em> digital<br />experiences.</h1>
          <p className="hero-original-intro">
            I'm dLightsDev. I build practical, responsive interfaces with clean code and careful attention to how people use them.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <Arrow /></a>
            <a className="text-link" href="#contact">Contact me <Arrow /></a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract developer interface composition">
          <div className="art-index">PORTFOLIO / 2026</div>
          <div className="art-window">
            <div className="window-bar"><span /><span /><span /><small>dlightsdev.js</small></div>
            <div className="code-lines" aria-hidden="true">
              <span><b>const</b> developer = {'{'}</span>
              <span>&nbsp;&nbsp;name: <i>'dLightsDev'</i>,</span>
              <span>&nbsp;&nbsp;focus: <i>'Digital experiences'</i>,</span>
              <span>&nbsp;&nbsp;mindset: <i>'Problem Solving'</i></span>
              <span>{'}'}</span>
            </div>
          </div>
          <div className="art-status"><span /> Available for remote work</div>
        </div>
      </div>
    </>
  )
}

export default Hero
