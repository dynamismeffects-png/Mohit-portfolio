import { motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'

export default function PageShell() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const isProjectDetail = /^\/work\/[^/]+$/.test(location.pathname)

  return (
    <div className="atmosphere">
      <div className="cloud cloud-one" />
      <div className="cloud cloud-two" />
      <div className="cloud cloud-three" />
      <motion.div
        className="page-canvas"
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.988 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        {isProjectDetail ? null : <Header />}
        <main>
          <Outlet />
        </main>
      </motion.div>
    </div>
  )
}
