import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'

const achievements = [
  {
    title: 'Dell FutureMinds AI Hackathon 2026',
    detail: 'Advanced to Prototype Session',
    subdetail: 'Selected from large national applicant pool',
    emoji: '🚀',
    color: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
  },
  {
    title: 'AI for Social Impact Challenge 2026',
    detail: 'Top 100 Finalist (Selected among 800+ teams)',
    subdetail: 'HCL Foundation × Startup TN | Anna University',
    emoji: '🏆',
    color: 'from-amber-500/20 to-yellow-500/20',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
  },
  {
    title: 'SU Hacks 2026',
    detail: 'Top 10 Finalist',
    subdetail: 'National Level Hackathon Finalist',
    emoji: '⚡',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
  },
  {
    title: 'Agentica 2.0 — 60-Hour Hackathon',
    detail: 'Participated & Built Agentic Systems',
    subdetail: 'IIIT Sri City National Hackathon',
    emoji: '🤖',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
  },
]

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="achievements" className="bg-surface-800/30">
      <SectionHeader title="Hackathons & Honors" subtitle="National hackathon finalist accolades, screening advancements, and technical recognitions." />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`glass border ${item.border} rounded-2xl p-5 flex flex-col justify-between text-left group hover:scale-[1.03] transition-all duration-300`}
          >
            <div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl border ${item.border} mb-3 group-hover:scale-110 transition-transform`}>
                {item.emoji}
              </div>
              <h3 className="text-sm font-bold text-gray-100 leading-snug mb-1">{item.title}</h3>
              <p className={`text-xs font-semibold ${item.text}`}>{item.detail}</p>
            </div>
            <div className="pt-3 mt-3 border-t border-white/5">
              <span className="text-[11px] text-gray-400 block">{item.subdetail}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
