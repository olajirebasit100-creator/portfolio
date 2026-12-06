import { useState } from 'react'
import Arrow from './Arrow.jsx'
import './ContactSection.css'

function ContactSection({ contact, socialLinks }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
      <p className="eyebrow eyebrow-light"><span /> Start a conversation</p>
      <h2 id="contact-title">Have an idea?<br />Let's make it <em>real.</em></h2>
      <div className="contact-bottom">
        <div className="contact-email-group">
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email} <Arrow /></a>
          <button className="copy-button" type="button" onClick={copyEmail}>{copied ? 'Copied!' : 'Copy email'}</button>
        </div>
        <a className="whatsapp-button" href={contact.whatsapp} target="_blank" rel="noreferrer">
          <img src={`${import.meta.env.BASE_URL}whatsapp.png`} alt="" aria-hidden="true" />
          Message
        </a>
      </div>
      <footer>
        <span>© 2026 dLightsDev</span>
        <span>Lagos, Nigeria · Open to remote work</span>
        <div className="contact-socials" aria-label="Social profiles">
          {socialLinks.map((social) => (
            <a key={social.name} href={social.href} target="_blank" rel="noreferrer">
              {social.icon && <img src={social.icon} alt="" aria-hidden="true" />}
              {social.name} <Arrow />
            </a>
          ))}
        </div>
      </footer>
    </section>
  )
}

export default ContactSection
