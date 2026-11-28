import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiCode, FiServer, FiDatabase, FiCpu, FiRadio, FiCheck } from 'react-icons/fi'

const skillCategories = [
  {
    id: 'applied-ml',
    category: 'Applied ML & Systems',
    icon: <FiRadio size={18} />,
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    skills: [
      { name: 'Wav2Vec2', level: 'Applied', context: 'Self-supervised speech embeddings for audio feature extraction' },
      { name: 'Spectrogram CNNs', level: 'Applied', context: 'Frequency-domain artifact analysis for synthetic voice detection' },
      { name: 'ONNX Quantization', level: 'Applied', context: 'INT8 model quantization shrinking size for edge device inference' },
      { name: 'WebRTC', level: 'Proficient', context: 'Streaming real-time live call audio in continuous frames' },
      { name: 'WebSockets', level: 'Advanced', context: 'Low-latency state events and bidirectional communication' },
      { name: 'Redis Pub/Sub', level: 'Advanced', context: 'Horizontal server scaling across game and broadcast shards' },
    ],
  },
  {
    id: 'languages',
    category: 'Programming Languages',
    icon: <FiCode size={18} />,
    color: 'from-orange-500/20 to-red-500/20',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'Advanced', context: 'Core MERN stack, async programming, browser APIs' },
      { name: 'TypeScript', level: 'Advanced', context: 'Strict typing, scalable frontend & server architectures' },
      { name: 'Java', level: 'Advanced', context: 'OOP, Spring Boot microservices, multithreading' },
      { name: 'Python', level: 'Proficient', context: 'ML pipelines, ONNX conversion, audio signal processing' },
      { name: 'SQL', level: 'Advanced', context: 'Relational querying, schema normalization, indexing' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend Engineering',
    icon: <FiCpu size={18} />,
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    skills: [
      { name: 'React.js', level: 'Advanced', context: 'Component reusability, custom hooks, real-time UI state' },
      { name: 'Tailwind CSS', level: 'Advanced', context: 'Responsive glassmorphism, fluid mobile-first layouts' },
      { name: 'Bootstrap', level: 'Proficient', context: 'Grid layouts, rapid prototyping, cross-browser compatibility' },
      { name: 'HTML5 & CSS3', level: 'Advanced', context: 'Semantic markup, accessibility, modern styling' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    icon: <FiServer size={18} />,
    color: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    text: 'text-green-400',
    skills: [
      { name: 'Node.js', level: 'Advanced', context: 'Event-driven backend architecture, stream handling' },
      { name: 'Express.js', level: 'Advanced', context: '8+ RESTful APIs built, routing, middleware auth' },
      { name: 'REST APIs', level: 'Advanced', context: 'JSON pipelines, request lifecycle, error-handling protocols' },
      { name: 'Git & Version Control', level: 'Advanced', context: 'Branching, PRs, 5-engineer team coordination (-40% conflicts)' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    icon: <FiDatabase size={18} />,
    color: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    skills: [
      { name: 'MongoDB', level: 'Advanced', context: 'Mongoose schemas, query optimization cutting latency by ~25%' },
      { name: 'MySQL', level: 'Advanced', context: 'Relational design, ACID constraints, query optimization' },
    ],
  },
]

export default function TechStack() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState('all')

  const displayedCategories = activeCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(c => c.id === activeCategory)

  return (
    <SectionWrapper id="skills">
      <SectionHeader 
        title="Technical Stack & Expertise" 
        subtitle="Languages, Applied ML models, systems engineering, frontend, and backend technologies."
      />

      <div ref={ref} className="space-y-6">
        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-brand-500 text-white shadow-md'
                : 'glass text-gray-400 hover:text-white'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeCategory === c.id
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              <span>{c.category}</span>
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedCategories.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className={`glass border ${group.border} rounded-2xl p-5 hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${group.color} border ${group.border} flex items-center justify-center ${group.text}`}>
                    {group.icon}
                  </div>
                  <h3 className={`text-xs font-bold uppercase tracking-wider ${group.text}`}>
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {group.skills.map(s => (
                    <div 
                      key={s.name}
                      className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-gray-200">{s.name}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          s.level === 'Advanced' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-brand-500/10 text-brand-300 border border-brand-500/20'
                        }`}>
                          {s.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1 leading-snug">{s.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
