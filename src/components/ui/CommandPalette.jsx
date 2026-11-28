import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiSearch, FiCommand, FiX, FiFileText, FiDownload, FiMail, 
  FiPhone, FiSun, FiMoon, FiGithub, FiLinkedin, FiExternalLink, 
  FiCode, FiAward, FiLayers, FiCheck
} from 'react-icons/fi'
import confetti from 'canvas-confetti'

export default function CommandPalette({ isOpen, onClose, onOpenResume, darkMode, toggleDark, onToast }) {
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        onClose(!isOpen)
      } else if (e.key === 'Escape' && isOpen) {
        onClose(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const scrollTo = (id) => {
    onClose(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const triggerDownload = () => {
    onClose(false)
    try {
      confetti({ particleCount: 75, spread: 60, origin: { y: 0.7 } })
    } catch {}
    const a = document.createElement('a')
    a.href = '/resume.pdf'
    a.download = 'Abirami_S_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    if (onToast) onToast({ type: 'success', title: 'Resume Downloaded', message: 'Official ATS-Optimized PDF downloaded.' })
  }

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    onClose(false)
    if (onToast) onToast({ type: 'success', title: `${label} Copied!`, message: text })
  }

  const actions = [
    {
      id: 'resume-view',
      category: 'Resume',
      title: 'Open Interactive ATS Resume Suite',
      desc: 'View ATS clean mode, print-ready layout & live skills breakdown',
      icon: <FiFileText size={16} className="text-brand-400" />,
      run: () => { onClose(false); onOpenResume() }
    },
    {
      id: 'resume-download',
      category: 'Resume',
      title: 'Download Official Resume PDF',
      desc: 'High-level, verified ATS-compliant PDF document',
      icon: <FiDownload size={16} className="text-emerald-400" />,
      run: triggerDownload
    },
    {
      id: 'nav-projects',
      category: 'Navigation',
      title: 'Explore Projects (8+ Deployments)',
      desc: 'BridgeBot, RoomieConnect, ShieldGig, Waste Management',
      icon: <FiCode size={16} className="text-violet-400" />,
      run: () => scrollTo('#projects')
    },
    {
      id: 'nav-skills',
      category: 'Navigation',
      title: 'View Full Tech Stack & Skills',
      desc: 'MERN, Java, Spring Boot, MySQL, MongoDB, Supabase',
      icon: <FiLayers size={16} className="text-cyan-400" />,
      run: () => scrollTo('#skills')
    },
    {
      id: 'nav-experience',
      category: 'Navigation',
      title: 'View Work Experience',
      desc: 'MERN Stack Developer Intern at i Genuine Technologies',
      icon: <FiAward size={16} className="text-amber-400" />,
      run: () => scrollTo('#experience')
    },
    {
      id: 'contact-email',
      category: 'Contact',
      title: 'Copy Email Address',
      desc: 'abirami.s2024it@sece.ac.in',
      icon: <FiMail size={16} className="text-blue-400" />,
      run: () => copyToClipboard('abirami.s2024it@sece.ac.in', 'Email')
    },
    {
      id: 'contact-phone',
      category: 'Contact',
      title: 'Copy Phone Number',
      desc: '+91 63836 10873',
      icon: <FiPhone size={16} className="text-green-400" />,
      run: () => copyToClipboard('+91 63836 10873', 'Phone')
    },
    {
      id: 'toggle-theme',
      category: 'Preferences',
      title: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      desc: 'Toggle system color scheme',
      icon: darkMode ? <FiSun size={16} className="text-yellow-400" /> : <FiMoon size={16} className="text-indigo-400" />,
      run: () => { toggleDark(); onClose(false) }
    },
    {
      id: 'link-github',
      category: 'Socials',
      title: 'Visit GitHub Repositories',
      desc: 'github.com/abiramiit',
      icon: <FiGithub size={16} className="text-gray-300" />,
      run: () => { window.open('https://github.com/abiramiit?tab=repositories', '_blank'); onClose(false) }
    },
    {
      id: 'link-linkedin',
      category: 'Socials',
      title: 'Connect on LinkedIn',
      desc: 'linkedin.com/in/abirami-s-7138a8332',
      icon: <FiLinkedin size={16} className="text-blue-500" />,
      run: () => { window.open('https://www.linkedin.com/in/abirami-s-7138a8332/', '_blank'); onClose(false) }
    }
  ]

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.desc.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onClose(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl rounded-2xl bg-surface-900 border border-white/10 shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-white/[0.02]">
              <FiSearch size={18} className="text-gray-400" />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or search (e.g., 'resume', 'skills', 'projects')..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIdx(0)
                }}
                className="flex-1 bg-transparent text-sm text-gray-100 placeholder-gray-500 focus:outline-none"
              />
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-gray-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                ESC
              </span>
              <button
                onClick={() => onClose(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Actions List */}
            <div className="max-h-80 overflow-y-auto p-2 divide-y divide-white/5">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-500">
                  No commands matching "{query}". Try "resume", "projects", or "contact".
                </div>
              ) : (
                filtered.map((action, idx) => (
                  <button
                    key={action.id}
                    onClick={action.run}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                      selectedIdx === idx ? 'bg-brand-500/15 border border-brand-500/30' : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                        {action.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-200 truncate">{action.title}</p>
                        <p className="text-[11px] text-gray-400 truncate">{action.desc}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500 flex-shrink-0">
                      {action.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-surface-800/80 border-t border-white/5 text-[11px] text-gray-500 font-mono">
              <span>Quick Navigator & Actions</span>
              <span className="flex items-center gap-2">
                <span>Navigate</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">↵</kbd>
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
