import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EXPERIENCE, SKILLS } from '../data/portfolio'
import { ArrowUpRight } from './Icons'
import { Reveal } from './Reveal'

const SKILLS_BY_NAME = new Map(SKILLS.map((skill) => [skill.name, skill]))

function ToolIcon({ name, short }) {
  return <span className={`tool-icon tool-${short.toLowerCase()}`} aria-label={name}>{short}</span>
}

export default function ExperienceBlock({ compact = false }) {
  return (
    <section className={`experience-section ${compact ? 'experience-compact' : ''}`}>
      <div className="ghost-word">EXPERIENCE</div>
      <div className="section-heading-row section-heading-light">
        <Reveal><h2>/EXPERIENCE</h2></Reveal>
        <span>Building ideas. Telling stories.</span>
      </div>
      <div className="experience-grid">
        <div className="experience-list">
          {EXPERIENCE.map((item, index) => (
            <motion.div className="experience-row" key={item.company} initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.08 }}>
              <Link className="experience-row-link" to={item.href} aria-label={`View work from ${item.company}`}>
                <span className="experience-dot" />
                <div className="experience-copy"><h3>{item.company}</h3><p>{item.role}</p></div>
                <time>{item.period}</time>
                <span className="experience-view">View work <ArrowUpRight size={15} /></span>
                <div className="experience-details">
                  <p>{item.summary}</p>
                  <div className="experience-tools" aria-label={`Tools used at ${item.company}`}>
                    {item.tools.map((tool) => {
                      const meta = SKILLS_BY_NAME.get(tool)
                      return <span className="experience-tool" key={tool}><ToolIcon name={tool} short={meta.short} />{tool}</span>
                    })}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <aside className="skill-rail">
          <span>TOOL PROGRESSION</span>
          {SKILLS.map((skill, index) => (
            <div className="skill-step" key={skill.name}>
              <span className="skill-order">0{index + 1}</span>
              <ToolIcon name={skill.name} short={skill.short} />
              <span className="skill-name"><strong>{skill.name}</strong><small>{skill.note}</small></span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}
