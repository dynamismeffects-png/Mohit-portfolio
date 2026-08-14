import { CONTACT } from '../data/portfolio'
import { ArrowUpRight } from '../components/Icons'
import { Reveal } from '../components/Reveal'
import ExperienceBlock from '../components/ExperienceBlock'
import ContactBlock from '../components/ContactBlock'

export default function AboutPage() {
  return (
    <>
      <section className="about-page page-section">
        <h1 className="page-display-title"><span className="outline">/ABOUT</span> MOHIT</h1>
        <div className="about-grid">
          <Reveal><p className="about-lead">I shape ideas into visuals that are clear, energetic, and worth watching.</p></Reveal>
          <div className="about-copy">
            <Reveal delay={0.08}><p>I am a Video Editor and Graphic Designer based in Agra, India. My work spans financial-brand communication, promotional films, social content, motion graphics, and visual storytelling.</p></Reveal>
            <Reveal delay={0.16}><p>With experience across agency teams and public-sector campaigns, I combines creative thinking with detail-led execution from the first frame to the final export.</p></Reveal>
            <Reveal delay={0.22}><a className="underlined-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">View LinkedIn <ArrowUpRight /></a></Reveal>
          </div>
        </div>
        <div className="about-values">
          {['Creative Thinking', 'Communication', 'Team Collaboration', 'Time Management'].map((item, index) => <Reveal delay={index * 0.05} key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></Reveal>)}
        </div>
      </section>
      <ExperienceBlock />
      <ContactBlock />
    </>
  )
}
