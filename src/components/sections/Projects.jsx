import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiGithub, FiExternalLink, FiSearch, FiCode, FiLayers, FiCheckCircle, FiCpu, FiRadio, FiShield } from 'react-icons/fi'

const projects = [
  {
    id: 'voice-clone-detector',
    title: 'Real-Time Deepfake / Voice-Clone Detector',
    subtitle: 'Streaming Audio AI Defense Mechanism',
    category: 'ai',
    description: 'Detects AI-cloned and synthetic voices during live telephone calls as a scam-call defense mechanism, processing audio as a binary classification problem (real vs. synthetic) continuously on live streaming audio rather than pre-recorded files.',
    tech: ['Wav2Vec2', 'Spectrogram CNNs', 'ONNX Runtime', 'INT8 Quantization', 'WebRTC', 'Python'],
    features: [
      'Dual feature extraction: Wav2Vec2 phonetic embeddings + spectrogram vocoder frequency artifacts',
      'INT8 ONNX model quantization cutting inference time for resource-constrained edge hardware',
      'Continuous WebRTC audio frame buffer running inference concurrently with live calls',
      'Real-time binary classifier preventing synthetic voice voice-spoofing scams',
    ],
    architecture: 'PyTorch/ONNX inference pipeline integrated with WebRTC streaming audio channels.',
    emoji: '🎙️',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    accent: 'text-purple-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: null,
    featured: true,
  },
  {
    id: 'multiplayer-game-server',
    title: 'Real-Time Multiplayer Game Server',
    subtitle: 'Lag Compensation & State Synchronization',
    category: 'systems',
    description: 'A distributed high-performance game server architecture designed to keep player state strictly consistent across network latency and jitter without waiting for full server round-trips.',
    tech: ['WebSockets', 'UDP', 'Client-Side Prediction', 'Server Reconciliation', 'Redis Pub/Sub'],
    features: [
      'Client-side speculative prediction rendering player input instantly with zero perceived latency',
      'Server reconciliation rolling back and re-applying unconfirmed inputs smoothly without visual snap',
      'Redis pub/sub horizontal scaling across multiple room/shard server processes',
      'Hybrid networking: loss-tolerant UDP for position sync, WebSockets for score/critical events',
    ],
    architecture: 'Horizontally scalable Node.js/Redis architecture with custom lag compensation algorithms.',
    emoji: '🕹️',
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/30',
    accent: 'text-blue-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: null,
    featured: true,
  },
  {
    id: 'aware-system',
    title: 'AWARE — Automated Pollution Warning & Evidence',
    subtitle: 'IoT Hardware & Environmental Analytics',
    category: 'civic',
    description: 'An automated environmental monitoring and evidence system detecting abnormal pollutant spikes at industrial, dust-generating, and waste-burning hotspots by correlating live sensor data with camera evidence, GPS, and timestamps.',
    tech: ['ESP32-CAM', 'PMS7003 Sensors', 'ADS1115 ADC', 'React', 'TypeScript', 'Node.js', 'WebSockets', 'GPS'],
    features: [
      'Evidence Pipeline: Sensor anomaly → Event validation → Camera image capture → Geotagging → Dashboard',
      'Solved critical ESP32-CAM ADC2/Wi-Fi hardware conflict by integrating external ADS1115 ADC via I2C',
      'Independent 4G/LoRa connectivity with solar/battery power, offline buffering, and weatherproof casing',
      'Live administrative incident command center with real-time WebSocket alerts',
    ],
    architecture: 'ESP32 IoT edge hardware transmitting validated sensor packets to Node.js backend and React dashboard.',
    emoji: '🛰️',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    accent: 'text-emerald-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: null,
    featured: true,
  },
  {
    id: 'bridgebot',
    title: 'BridgeBot',
    subtitle: 'AI Multilingual Broadcast Platform',
    category: 'ai',
    description: 'A real-time multilingual communication broadcast platform where supervisors create broadcast rooms and participants join with room codes, receiving messages translated into their preferred languages in real time.',
    tech: ['React', 'TypeScript', 'Supabase Realtime', 'AI Translation', 'Web Speech TTS'],
    features: [
      'Real-time supervisor room broadcasting',
      'Instant AI translation into multiple languages',
      'Text-to-Speech audio playback for accessibility',
      'Supabase Realtime WebSocket communication',
    ],
    architecture: 'React + TypeScript SPA on Vercel with Supabase Realtime channels and neural translation APIs.',
    emoji: '🌐',
    color: 'from-brand-500/20 to-indigo-500/20',
    border: 'border-brand-500/30',
    accent: 'text-brand-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: 'https://bridge-bot-blue.vercel.app/',
    featured: true,
  },
  {
    id: 'roomieconnect',
    title: 'RoomieConnect',
    subtitle: 'Smart Roommate Matching & Community',
    category: 'fullstack',
    description: 'An algorithmic roommate discovery platform matching college students and young professionals by analyzing lifestyle preferences, sleep habits, cleanliness, and budget with real-time in-app chat.',
    tech: ['React', 'TypeScript', 'Firebase', 'Supabase', 'Tailwind CSS'],
    features: [
      'Multi-factor lifestyle compatibility algorithm',
      'Interactive compatibility percentage score',
      'Real-time in-app direct messaging',
      'Secure profile verification and preference filtering',
    ],
    architecture: 'TypeScript frontend with reactive state, Supabase auth/storage and Firebase real-time listeners.',
    emoji: '🏠',
    color: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-500/30',
    accent: 'text-pink-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: 'https://roomieconnect-v2.vercel.app/',
    featured: true,
  },
  {
    id: 'shieldgig',
    title: 'DevTrails ShieldGig',
    subtitle: 'InsurTech for On-Demand Gig Workers',
    category: 'civic',
    description: 'A micro-insurance platform designed for delivery personnel and gig workers providing financial safety nets based on weekly delivery performance, dynamic income protection, and streamlined claims.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
    features: [
      'Dynamic income volatility insurance calculator',
      'Simplified digital claims filing workflow',
      'Interactive driver earnings & risk dashboard',
      'Instant policy generation and tier management',
    ],
    architecture: 'Full stack architecture with dynamic policy calculations and responsive dashboard UI.',
    emoji: '🛡️',
    color: 'from-amber-500/20 to-yellow-500/20',
    border: 'border-amber-500/30',
    accent: 'text-amber-400',
    github: 'https://github.com/abiramiit?tab=repositories',
    demo: 'https://devtrails-app-final.vercel.app/',
    featured: true,
  },
]

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Voice Defense' },
  { id: 'systems', label: 'Systems & Networking' },
  { id: 'civic', label: 'IoT & CivicTech' },
  { id: 'fullstack', label: 'Full Stack & Cloud' },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = projects.filter(p => {
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory
    const q = searchQuery.toLowerCase()
    const matchesSearch = 
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tech.some(t => t.toLowerCase().includes(q))
    return matchesCat && matchesSearch
  })

  return (
    <SectionWrapper id="projects">
      <SectionHeader 
        title="Featured Engineering Projects" 
        subtitle="AI voice defense systems, distributed multiplayer engines, IoT environmental telemetry, and full-stack web platforms."
      />

      <div ref={ref} className="space-y-8">
        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-xl bg-white/5 border border-white/10">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === c.id
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={15} />
            <input
              type="text"
              placeholder="Search tech (Wav2Vec2, WebSockets, Redis, ESP32)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-brand-500/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-300"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`card relative overflow-hidden group flex flex-col justify-between border ${project.border} hover:border-brand-400/50 hover:shadow-2xl transition-all duration-300`}
              >
                {/* Top Subtle Gradient Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color} opacity-80`} />

                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.color} border ${project.border} flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        {project.emoji}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-100 group-hover:text-brand-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className={`text-xs font-medium ${project.accent}`}>
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {project.demo && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live App
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-xs sm:text-[13px] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Features Bullet Points */}
                  <ul className="space-y-1.5 mb-5">
                    {project.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-xs text-gray-400">
                        <FiCheckCircle size={12} className={`${project.accent} mt-0.5 flex-shrink-0`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Section: Tech Tags & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4 pt-2 border-t border-white/5">
                    {project.tech.map(t => (
                      <span 
                        key={t} 
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 text-gray-300 border border-white/10 group-hover:border-white/20 transition-colors font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-500/15 hover:bg-brand-500/25 border border-brand-500/30 text-brand-300 text-xs font-semibold transition-all hover:scale-105 active:scale-95"
                        >
                          <FiExternalLink size={12} />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold transition-all hover:text-white"
                        >
                          <FiGithub size={12} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>

                    <span className="text-[10px] font-mono text-gray-500 uppercase">
                      {project.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  )
}
