import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'

const profiles = [
  {
    platform: 'SkillRack',
    emoji: '⚡',
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    link: 'https://skillrack.com',
    stats: [
      { label: 'Problems Solved', value: 1193, suffix: '+' },
    ],
    badge: '🏆 High Volume Solver',
  },
  {
    platform: 'LeetCode',
    emoji: '🧩',
    color: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    link: 'https://leetcode.com',
    stats: [
      { label: 'Problems Solved', value: 267, suffix: '+' },
    ],
    badge: 'Active Daily Streaks',
  },
  {
    platform: 'CodeChef',
    emoji: '👨‍🍳',
    color: 'from-amber-500/20 to-brown-500/20',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    link: 'https://codechef.com',
    stats: [
      { label: 'Problems Solved', value: 101, suffix: '+' },
    ],
    badge: 'Competitive Programmer',
  },
]

export default function CodingProfiles() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <SectionWrapper id="coding">
      <SectionHeader title="Competitive Programming" subtitle="Continuous algorithmic problem solving across LeetCode, SkillRack, and CodeChef." />
      <div ref={ref} className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {profiles.map((p, i) => (
          <motion.a
            key={p.platform}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`glass border ${p.border} rounded-2xl p-6 flex flex-col justify-between group hover:scale-105 hover:shadow-glow transition-all duration-300`}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-2xl border ${p.border}`}>
                  {p.emoji}
                </div>
                <div>
                  <h3 className={`text-base font-bold ${p.text}`}>{p.platform}</h3>
                  {p.badge && <p className="text-[11px] text-gray-400">{p.badge}</p>}
                </div>
              </div>
              <div className="grid gap-2">
                {p.stats.map(stat => (
                  <div key={stat.label} className="flex items-baseline justify-between">
                    <span className="text-xs text-gray-500">{stat.label}</span>
                    <span className={`text-2xl font-bold font-mono ${p.text}`}>
                      {inView ? (
                        <CountUp end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                      ) : '0'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-3 mt-4 border-t border-white/5 text-[11px] text-gray-500 flex items-center justify-between">
              <span>View Profile</span>
              <span className="text-brand-400 font-mono">↗</span>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  )
}
