import { Navigate, Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CONTACT, PROJECTS } from '../data/portfolio'
import brandGalleries from 'virtual:brand-galleries'
import { ArrowLeft, ArrowUpRight, WhatsAppIcon } from '../components/Icons'
import ContactBlock from '../components/ContactBlock'
import { Reveal } from '../components/Reveal'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) return <Navigate to="/work" replace />
  const localArchive = brandGalleries[project.archive] ?? []
  const gallery = localArchive.length ? localArchive : project.gallery

  return (
    <>
      <article className="project-page page-section">
        <div className="project-topline">
          <Link to="/work"><ArrowLeft /> Back</Link>
          <span className="availability"><i /> Available for New Project</span>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a>
        </div>
        <div className="project-case-header">
          <div className="project-intro">
            <div className="project-title-area">
              <span className="project-kicker">Brand archive / {String(gallery.length).padStart(2, '0')} pieces</span>
              <motion.h1 initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{project.title}</motion.h1>
              <p>{project.description}</p>
              <div className="project-actions"><a className="button button-light" href="#all-brand-work">View all {project.title} work <ArrowUpRight /></a><a className="button button-ghost" href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a></div>
            </div>
            <aside>
              <div><strong>Role</strong><span>Graphic Designer</span></div>
              <div><strong>Timeline</strong><span>{project.year}</span></div>
              <div><strong>Tools</strong><span>{project.tools}</span></div>
            </aside>
          </div>
          <div className="project-facts">
            <div><strong>{project.category}</strong><span>Category</span></div>
            <div><strong>{project.title}</strong><span>Project</span></div>
            <div><strong>Graphic Designer</strong><span>Role</span></div>
            <div><strong>{project.year}</strong><span>Year</span></div>
          </div>
        </div>
        <motion.div className="project-hero-media" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0)' }} transition={{ duration: 1, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}>
          <img src={project.cover} alt={`${project.title} featured artwork`} />
        </motion.div>
        <section className="project-story">
          <Reveal><h2>/THE WORK</h2></Reveal>
          <Reveal delay={0.08}><p>{project.detail}</p></Reveal>
        </section>
        <section className="project-gallery" id="all-brand-work">
          <div className="gallery-title"><div><span>COMPLETE LOCAL ARCHIVE</span><h2>/ALL {project.title.toUpperCase()} WORK</h2></div><span>{String(gallery.length).padStart(2, '0')} / IMAGES</span></div>
          <div className="gallery-grid">
            {gallery.map((image, index) => <motion.figure key={`${project.slug}-${image}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '120px' }} transition={{ duration: 0.6 }}><span>{String(index + 1).padStart(2, '0')}</span><img src={image} alt={`${project.title} gallery artwork ${index + 1}`} loading="lazy" decoding="async" /></motion.figure>)}
          </div>
        </section>
      </article>
      <ContactBlock />
    </>
  )
}
