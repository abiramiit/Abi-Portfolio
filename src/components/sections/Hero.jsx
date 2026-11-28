import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiFileText, FiCode, FiAward, FiExternalLink, FiCommand, FiShield } from 'react-icons/fi'
import confetti from 'canvas-confetti'
import AIBioVoice from '../ui/AIBioVoice'

const PROFILE_IMG = '/profile.png'

const socials = [
  { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/abirami-s-7138a8332/', label: 'LinkedIn' },
  { icon: <FiGithub size={18} />, href: 'https://github.com/abiramiit?tab=repositories', label: 'GitHub' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero({ onOpenResume, onOpenCommand, onToast }) {
  const handleDownload = () => {
    try {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.7 } })
    } catch {}
    const a = document.createElement('a')
    a.href = '/resume.pdf'
    a.download = 'Abirami_S_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    if (onToast) onToast({ type: 'success', title: 'Official Resume Downloaded', message: 'ATS-Optimized PDF saved.' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden px-4 pt-20 pb-12 print:hidden"
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full opacity-20 filter blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(92,124,250,0.45) 0%, transparent 70%)' }} 
        />
        <div 
          className="absolute top-10 right-10 w-[450px] h-[450px] rounded-full opacity-15 filter blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.5) 0%, transparent 70%)' }} 
        />
        <div 
          className="absolute bottom-10 left-10 w-[450px] h-[450px] rounded-full opacity-15 filter blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.35) 0%, transparent 70%)' }} 
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="container-max relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-8">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left max-w-2xl">
          {/* Status badge & AI audio bar */}
          <motion.div {...fadeUp(0.1)} className="flex flex-wrap items-center gap-3 mb-5 justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-500/10 text-brand-300 border border-brand-500/25">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              B.Tech IT • 8.605 CGPA
            </span>
            <AIBioVoice onToast={onToast} />
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
            Hi, I'm{' '}
            <span className="gradient-text">Abirami S</span>
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="text-lg sm:text-xl text-gray-300 font-medium mb-3">
            B.Tech Information Technology Student{' '}
            <span className="text-brand-400">|</span> Full Stack & Applied ML / Systems Developer
          </motion.p>

          <motion.p {...fadeUp(0.4)} className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            Building high-impact systems across the <strong className="text-gray-200">MERN Stack</strong>, <strong className="text-gray-200">Applied ML (Wav2Vec2, ONNX)</strong>, and <strong className="text-gray-200">Real-Time Networking (WebRTC, WebSockets, Redis)</strong>. Solved 1,193+ problems on SkillRack and 267+ on LeetCode. Dell FutureMinds AI Hackathon 2026 Prototype Finalist.
          </motion.p>

          {/* Action Buttons */}
          <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3.5 justify-center lg:justify-start mb-8">
            <button 
              onClick={onOpenResume} 
              className="btn-primary flex items-center gap-2 shadow-lg hover:shadow-brand-500/25"
            >
              <FiFileText size={16} /> View ATS Resume
            </button>

            <button 
              onClick={handleDownload} 
              className="btn-outline flex items-center gap-2"
            >
              <FiDownload size={16} /> Download PDF
            </button>

            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} 
              className="btn-outline flex items-center gap-2"
            >
              <FiMail size={16} /> Contact Me
            </button>
          </motion.div>

          {/* Quick command & Social Links */}
          <motion.div {...fadeUp(0.6)} className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
            <div className="flex items-center gap-2.5">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/40 hover:bg-brand-500/5 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>

            <span className="h-4 w-px bg-white/10 hidden sm:block" />

            <button
              onClick={() => onOpenCommand(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 text-xs text-gray-400 hover:text-gray-200 hover:border-white/20 transition-all font-mono"
            >
              <FiCommand size={12} className="text-brand-400" />
              <span>Press <kbd className="text-[10px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">Ctrl + K</kbd> for quick actions</span>
            </button>
          </motion.div>
        </div>

        {/* Profile Image & Interactive Tech Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex-shrink-0 flex items-center justify-center relative"
        >
          <div className="relative">
            {/* Outer animated ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-6 rounded-full border border-dashed border-brand-500/30"
            />
            {/* Middle subtle glow ring */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-brand-500/20 to-violet-500/20 blur-md opacity-75" />

            {/* Profile Avatar Card */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-2 border-brand-500/40 p-1.5 bg-surface-900 shadow-2xl">
              <img
                src={PROFILE_IMG}
                alt="Abirami S"
                className="w-full h-full object-cover rounded-full filter contrast-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.parentElement.innerHTML = `
                    <div class="w-full h-full rounded-full bg-gradient-to-br from-brand-600 to-violet-700 flex items-center justify-center text-white font-bold text-4xl font-mono">
                      AS
                    </div>
                  `
                }}
              />
            </div>

            {/* Floating Micro Badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 -right-6 px-3 py-1.5 rounded-xl glass border border-brand-500/30 text-xs font-semibold text-gray-200 shadow-xl flex items-center gap-1.5"
            >
              <FiCode className="text-brand-400" />
              <span>Full Stack / MERN</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-6 px-3 py-1.5 rounded-xl glass border border-violet-500/30 text-xs font-semibold text-gray-200 shadow-xl flex items-center gap-1.5"
            >
              <FiShield className="text-violet-400" />
              <span>Cyber Security Intern</span>
            </motion.div>

            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-1/2 -left-12 -translate-y-1/2 px-2.5 py-1 rounded-xl glass border border-emerald-500/30 text-[11px] font-semibold text-emerald-400 shadow-xl hidden sm:flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>1,193+ Solved</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
