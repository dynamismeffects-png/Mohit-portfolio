import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { CONTACT } from '../data/portfolio'
import { ArrowUpRight, MenuIcon, WhatsAppIcon } from './Icons'

const navItems = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Mohit Kumar home">Mohit Kumar</Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
      </nav>
      <a className="button button-dark header-whatsapp" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
        <WhatsAppIcon /> WhatsApp <ArrowUpRight size={15} />
      </a>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
        <MenuIcon open={open} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            {navItems.map((item, index) => (
              <motion.div key={item.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + index * 0.05 }}>
                <NavLink to={item.to} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight /></NavLink>
              </motion.div>
            ))}
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /> Chat on WhatsApp</a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
