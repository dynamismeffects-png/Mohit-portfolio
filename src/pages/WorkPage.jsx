import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PROJECTS, VIDEO_CATEGORIES } from '../data/portfolio'
import brandGalleries from 'virtual:brand-galleries'
import { ArrowDown, ArrowUpRight } from '../components/Icons'
import ProjectCard from '../components/ProjectCard'
import VideoCard from '../components/VideoCard'
import ContactBlock from '../components/ContactBlock'

export default function WorkPage() {
  const [tab, setTab] = useState('graphics')

  return (
    <>
      <section className="work-page page-section">
        <div className="work-page-intro">
          <h1 className="page-display-title"><span className="outline">/SELECTED</span> WORK</h1>
          <p>A curated selection of brand campaigns, finance explainers, social graphics, and video edits—built to make complex ideas feel immediate.</p>
        </div>
        <div className="work-tabs">
          <div className="work-tab-buttons" role="tablist" aria-label="Portfolio categories">
            <button type="button" role="tab" aria-selected={tab === 'graphics'} className={tab === 'graphics' ? 'active' : ''} onClick={() => setTab('graphics')}>Graphic Design</button>
            <button type="button" role="tab" aria-selected={tab === 'video'} className={tab === 'video' ? 'active' : ''} onClick={() => setTab('video')}>Video Editing</button>
          </div>
          <a className="work-all-link" href="#all-work-title">All Work <ArrowDown size={15} /></a>
          <span>Scroll to explore <ArrowDown size={15} /></span>
        </div>
        <AnimatePresence mode="wait">
          {tab === 'graphics' ? (
            <motion.div key="graphics" className="graphics-panel" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }}>
              <div className="project-grid">
                {PROJECTS.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
              </div>
              <section className="all-work-section" aria-labelledby="all-work-title">
                <div className="all-work-heading">
                  <h2 id="all-work-title"><span>/ALL</span> WORK</h2>
                  <p>Explore the complete local archive by brand.</p>
                </div>
                <div className="brand-work-list">
                  {PROJECTS.map((project, index) => {
                    const archiveCount = brandGalleries[project.archive]?.length ?? 0
                    const totalCount = Math.max(archiveCount, project.gallery.length)
                    return (
                      <article className="brand-work-row" key={project.slug}>
                        <span className="brand-work-index">{String(index + 1).padStart(2, '0')}</span>
                        <h3>{project.title}</h3>
                        <span className="brand-work-count">{String(totalCount).padStart(2, '0')} pieces</span>
                        <Link className="brand-work-link" to={`/work/${project.slug}`}>View brand work <ArrowUpRight size={16} /></Link>
                        <Link className="brand-work-thumb" data-brand={project.slug} to={`/work/${project.slug}`} aria-label={`View all ${project.title} work`}>
                          <img src={project.logo} alt={`${project.title} logo`} loading="lazy" />
                        </Link>
                      </article>
                    )
                  })}
                </div>
              </section>
              <div className="video-strip-heading work-video-heading">
                <h2>VIDEO EDITING</h2>
                <button type="button" onClick={() => setTab('video')}>Explore video work <ArrowUpRight size={16} /></button>
              </div>
              <div className="video-grid work-video-preview">
                {VIDEO_CATEGORIES.map((item, index) => <VideoCard item={item} index={index} key={item.title} />)}
              </div>
            </motion.div>
          ) : (
            <motion.div key="video" className="video-work-grid" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4 }}>
              {VIDEO_CATEGORIES.map((item, index) => <VideoCard item={item} index={index} key={item.title} />)}
              <div className="local-video-note"><span>Watch every edit right here.</span><small>Local playback. No Drive redirects.</small></div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
      <ContactBlock />
    </>
  )
}
