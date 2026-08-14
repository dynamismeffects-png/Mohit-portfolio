import { motion } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0, y = 38, as = 'div' }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={`reveal ${className}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}

export function LineReveal({ children, className = '', delay = 0 }) {
  return (
    <span className={`line-mask ${className}`}>
      <motion.span initial={{ y: '112%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.span>
    </span>
  )
}
