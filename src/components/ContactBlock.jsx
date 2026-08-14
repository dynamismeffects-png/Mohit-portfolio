import { CONTACT } from '../data/portfolio'
import { ArrowUpRight, WhatsAppIcon } from './Icons'
import { Reveal } from './Reveal'

export default function ContactBlock({ full = false }) {
  return (
    <section className={`contact-section ${full ? 'contact-full' : ''}`}>
      <div className="contact-headline" aria-label="Have a project in mind?">
        <Reveal><span className="outline">HAVE A</span></Reveal>
        <Reveal delay={0.08}><span>PROJECT</span></Reveal>
        <Reveal delay={0.16}><span>IN MIND?</span></Reveal>
      </div>
      <div className="contact-details">
        <Reveal><p>Let’s create something<br />worth watching.</p></Reveal>
        <Reveal delay={0.08}><a className="button button-dark contact-button" href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> Chat on WhatsApp</a></Reveal>
        <Reveal delay={0.14}><a className="underlined-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight /></a></Reveal>
        <Reveal delay={0.2}><a className="plain-contact" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><span className="location">Agra, India</span></Reveal>
      </div>
      <div className="footer-line"><span>Mohit Kumar © 2026</span><span>Video Editor & Graphic Designer</span></div>
    </section>
  )
}
