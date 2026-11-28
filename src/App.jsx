import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import ResumeSection from './components/sections/ResumeSection'
import Projects from './components/sections/Projects'
import TechStack from './components/sections/TechStack'
import Experience from './components/sections/Experience'
import Education from './components/sections/Education'
import Achievements from './components/sections/Achievements'
import CodingProfiles from './components/sections/CodingProfiles'
import Certifications from './components/sections/Certifications'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import Loader from './components/ui/Loader'
import ScrollProgress from './components/ui/ScrollProgress'
import ParticleBackground from './components/ui/ParticleBackground'
import ResumeModal from './components/sections/ResumeModal'
import CommandPalette from './components/ui/CommandPalette'
import Toast from './components/ui/Toast'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    if (darkMode) {
      html.classList.add('dark')
      html.classList.remove('light')
      document.body.style.backgroundColor = '#0a0a0f'
      document.body.style.color = '#f1f5f9'
    } else {
      html.classList.remove('dark')
      html.classList.add('light')
      document.body.style.backgroundColor = '#f8fafc'
      document.body.style.color = '#0f172a'
    }
  }, [darkMode])

  if (loading) return <Loader />

  return (
    <div className={darkMode ? 'dark relative' : 'light relative'}>
      <ParticleBackground />
      <ScrollProgress />
      
      <Navbar 
        darkMode={darkMode} 
        toggleDark={() => setDarkMode(d => !d)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="relative z-10">
        <Hero 
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          onToast={setToast}
        />
        <About />
        <ResumeSection 
          onOpenModal={() => setResumeOpen(true)}
          onToast={setToast}
        />
        <Projects />
        <TechStack />
        <Experience />
        <Education />
        <Achievements />
        <CodingProfiles />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {/* Interactive Overlays */}
      <ResumeModal 
        isOpen={resumeOpen} 
        onClose={() => setResumeOpen(false)}
        onToast={setToast}
      />

      <CommandPalette 
        isOpen={commandOpen}
        onClose={setCommandOpen}
        onOpenResume={() => setResumeOpen(true)}
        darkMode={darkMode}
        toggleDark={() => setDarkMode(d => !d)}
        onToast={setToast}
      />

      <Toast 
        toast={toast} 
        onClose={() => setToast(null)} 
      />
    </div>
  )
}
