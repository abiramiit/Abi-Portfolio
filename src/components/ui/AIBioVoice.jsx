import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiVolume2, FiVolumeX, FiPlay, FiSquare } from 'react-icons/fi'

const BIO_TEXT = 
  "Hello and welcome! I'm Abirami S, a B.Tech Information Technology student at Sri Eshwar College of Engineering and a passionate Full Stack Developer. I specialize in building enterprise-grade MERN stack applications, Java Spring Boot backends, and AI-powered platforms like BridgeBot and TestGenie. I love solving algorithmic challenges and engineering software that creates positive societal impact. Feel free to explore my projects and connect with me!"

export default function AIBioVoice({ onToast }) {
  const [speaking, setSpeaking] = useState(false)
  const [supported, setSupported] = useState(false)
  const synthRef = useRef(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis
      setSupported(true)
    }
  }, [])

  const toggleSpeak = () => {
    if (!supported || !synthRef.current) {
      if (onToast) onToast({ type: 'error', title: 'Audio synthesis not supported in this browser' })
      return
    }

    if (speaking) {
      synthRef.current.cancel()
      setSpeaking(false)
      if (onToast) onToast({ type: 'info', title: 'Audio paused' })
      return
    }

    synthRef.current.cancel() // clear any queue
    const utterance = new SpeechSynthesisUtterance(BIO_TEXT)
    utterance.rate = 1.0
    utterance.pitch = 1.05

    // Choose preferred natural voice if available
    const voices = synthRef.current.getVoices()
    const preferred = voices.find(v => (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Zira')) && v.lang.startsWith('en'))
    if (preferred) utterance.voice = preferred

    utterance.onstart = () => {
      setSpeaking(true)
      if (onToast) onToast({ type: 'success', title: 'Playing AI Executive Bio', message: 'Voice introduction in progress' })
    }
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    synthRef.current.speak(utterance)
  }

  if (!supported) return null

  return (
    <div className="inline-flex items-center gap-2 p-1.5 pl-3 pr-2.5 rounded-full bg-brand-500/10 border border-brand-500/25 backdrop-blur-md text-xs font-medium text-brand-300 print:hidden hover:border-brand-400/40 transition-all">
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2 w-2">
          {speaking && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${speaking ? 'bg-brand-400' : 'bg-gray-500'}`}></span>
        </span>
        <span className="text-gray-300 font-mono text-[11px]">
          {speaking ? 'AI Audio Playing' : 'AI Audio Intro'}
        </span>
      </div>

      {/* Dynamic Soundwave Equalizer */}
      <div className="flex items-center gap-0.5 h-3 px-1">
        {[0.4, 0.8, 0.5, 0.9, 0.6].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: speaking ? [0.3, 1, 0.4] : 0.3 }}
            transition={{
              duration: 0.5 + i * 0.1,
              repeat: speaking ? Infinity : 0,
              ease: 'easeInOut',
            }}
            className={`w-0.5 h-full rounded-full ${speaking ? 'bg-brand-400' : 'bg-gray-600'}`}
          />
        ))}
      </div>

      <button
        onClick={toggleSpeak}
        aria-label={speaking ? 'Stop AI Bio Audio' : 'Play AI Bio Audio'}
        className="w-6 h-6 rounded-full bg-brand-500 hover:bg-brand-400 text-white flex items-center justify-center transition-all shadow-sm active:scale-95"
      >
        {speaking ? <FiSquare size={10} /> : <FiPlay size={10} className="ml-0.5" />}
      </button>
    </div>
  )
}
