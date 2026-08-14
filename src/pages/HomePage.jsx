import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ContactBlock from '../components/ContactBlock'
import ExperienceBlock from '../components/ExperienceBlock'
import { ArrowDown, ArrowUpRight } from '../components/Icons'
import ProjectCard from '../components/ProjectCard'
import { LineReveal, Reveal } from '../components/Reveal'
import VideoCard from '../components/VideoCard'
import { CONTACT, PROJECTS, VIDEO_CATEGORIES } from '../data/portfolio'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero-name">
          <LineReveal><span className="outline">MOHIT</span></LineReveal>
          <LineReveal delay={0.12}><span>KUMAR</span></LineReveal>
        </h1>
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.54 }}>
          <h2>Video Editor & Graphic Designer</h2>
          <p>Crafting high-impact visuals and films <br />that tell stories, engage audiences, and elevate brands.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/work">View Work <ArrowUpRight /></Link>
            <a className="underlined-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
        <motion.a className="scroll-cue" href="#selected-work" aria-label="Scroll to selected work" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}><ArrowDown /></motion.a>
      </section>

      <section className="selected-work" id="selected-work">
        <div className="section-heading-row">
          <Reveal><h2><span>/SELECTED</span> WORK</h2></Reveal>
          <Link className="section-icon-link" to="/work" aria-label="View all projects"><ArrowDown /></Link>
        </div>
        <div className="project-grid home-project-grid">
          {PROJECTS.slice(0, 4).map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
        </div>
        <div className="video-strip-heading">
          <Reveal><h2>VIDEO EDITING</h2></Reveal>
          <Link to="/work">Play all video work <ArrowUpRight size={16} /></Link>
        </div>
        <div className="video-grid">
          {VIDEO_CATEGORIES.map((item, index) => <VideoCard item={item} index={index} key={item.title} />)}
        </div>
      </section>
      <ExperienceBlock compact />
      <ContactBlock />
    </>
  )
}
