import './App.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectsSection from './components/ProjectsSection.jsx'
import AboutSection from './components/AboutSection.jsx'
import SkillsSection from './components/SkillsSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import { projects, skills, contact, socialLinks } from './data/portfolioData.js'

function App() {
  return (
    <div className="site-shell">
      <Header />
      <main id="top">
        <Hero />
        <ProjectsSection projects={projects} />
        <AboutSection />
        <SkillsSection skills={skills} />
        <ContactSection contact={contact} socialLinks={socialLinks} />
      </main>
    </div>
  )
}

export default App
