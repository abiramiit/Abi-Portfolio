import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMoon, FiSun, FiMenu, FiX, FiFileText, FiCommand, FiDownload } from 'react-icons/fi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume', isBadge: 'ATS' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, toggleDark, onOpenResume, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = navLinks.map(l => l.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 print:hidden ${
        scrolled
          ? 'bg-surface-900/85 dark:bg-surface-900/85 backdrop-blur-xl border-b border-white/5 shadow-card'
          : 'bg-transparent'
      }`}
      style={!darkMode && scrolled ? { backgroundColor: 'rgba(248,250,252,0.9)' } : {}}
    >
      <nav className="container-max flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); handleNav('#hero') }}
          className="text-lg sm:text-xl font-bold flex items-center gap-1.5"
        >
          <span className="gradient-text">Abirami</span>
          <span className="text-white dark:text-white font-medium">S</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 ml-0.5" />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ label, href, isBadge }) => (
            <button
              key={href}
              onClick={() => handleNav(href)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                active === href.slice(1)
                  ? 'text-brand-400 bg-brand-500/10'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
              }`}
            >
              <span>{label}</span>
              {isBadge && (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  {isBadge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Command Trigger */}
          <button
            onClick={() => onOpenCommand(true)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Open Command Palette"
          >
            <FiCommand size={13} className="text-brand-400" />
            <kbd className="text-[10px] font-mono bg-white/5 px-1 rounded">⌘K</kbd>
          </button>

          {/* Quick ATS Resume Modal Launcher */}
          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/15 hover:bg-brand-500/25 border border-brand-500/30 text-xs font-semibold text-brand-300 transition-all hover:scale-105 active:scale-95"
          >
            <FiFileText size={13} />
            <span>ATS Resume</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-100 hover:bg-white/5 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-gray-100 hover:bg-white/5 transition-all"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-surface-900/95 border-b border-white/10 backdrop-blur-xl px-4 py-4 space-y-2 shadow-2xl"
          >
            {navLinks.map(({ label, href, isBadge }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                  active === href.slice(1)
                    ? 'text-brand-400 bg-brand-500/10'
                    : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
                }`}
              >
                <span>{label}</span>
                {isBadge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                    {isBadge}
                  </span>
                )}
              </button>
            ))}

            <div className="pt-2 border-t border-white/10 flex items-center gap-2">
              <button
                onClick={() => { setMenuOpen(false); onOpenResume(); }}
                className="w-full btn-primary !py-2.5 !text-xs !justify-center"
              >
                <FiFileText size={14} /> Open Full ATS Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
