import { useRef } from 'react'
import { motion } from 'framer-motion'
import { PlayIcon } from './Icons'

export default function VideoCard({ item, index = 0 }) {
  const videoRef = useRef(null)

  const showThumbnailFrame = (video) => {
    if (!Number.isFinite(video.duration)) return
    video.currentTime = Math.min(item.thumbnailTime, Math.max(0, video.duration - 0.1))
  }

  const playPreview = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }

  const resetPreview = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    showThumbnailFrame(video)
  }

  return (
    <motion.article className="video-card" onMouseEnter={playPreview} onMouseLeave={resetPreview} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: index * 0.07 }}>
      <video ref={videoRef} controls muted playsInline preload="metadata" onLoadedMetadata={(event) => showThumbnailFrame(event.currentTarget)} aria-label={`${item.title}: ${item.subtitle}`}>
        <source src={item.src} type="video/mp4" />
        Your browser does not support local video playback.
      </video>
      <span className="video-preview-mark" aria-hidden="true"><PlayIcon size={18} /></span>
      <span className="video-copy"><strong>{item.title}</strong><small>{item.subtitle}</small></span>
    </motion.article>
  )
}
