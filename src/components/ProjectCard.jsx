import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from './Icons'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className={`project-card project-${project.tone}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link className="project-media" to={`/work/${project.slug}`} aria-label={`View ${project.title} project`}>
        <motion.img src={project.cover} alt={`${project.title} project artwork`} loading={index > 1 ? 'lazy' : 'eager'} whileHover={{ scale: 1.045 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} />
        <span className="project-hover"><ArrowUpRight size={26} /></span>
      </Link>
      <div className="project-meta">
        <h3><Link to={`/work/${project.slug}`}>{project.title}</Link></h3>
        <span>{project.category} / {project.year}</span>
        <Link className="icon-link" to={`/work/${project.slug}`} aria-label={`Open ${project.title}`}><ArrowUpRight /></Link>
      </div>
    </motion.article>
  )
}
