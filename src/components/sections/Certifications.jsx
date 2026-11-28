import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiAward, FiCheckCircle } from 'react-icons/fi'

const certs = [
  {
    title: 'Cyber Security Internship',
    issuer: 'Internz Learn',
    credential: 'ID: IL103240',
    year: '2025',
    emoji: '🛡️',
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
  },
  {
    title: 'The Complete Java Programmer: Scratch to Advanced',
    issuer: 'Udemy',
    credential: 'Verified Certificate',
    year: '2025',
    emoji: '💻',
    color: 'from-purple-500/20 to-violet-500/20',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
  },
  {
    title: 'Java Oracle Batch',
    issuer: 'Oracle',
    credential: 'Java Specialist',
    year: '2025',
    emoji: '☕',
    color: 'from-red-500/20 to-orange-500/20',
    border: 'border-red-500/30',
    text: 'text-red-400',
  },
  {
    title: 'SQL for Beginners',
    issuer: 'Udemy',
    credential: 'RDBMS Mastery',
    year: '2025',
    emoji: '🗄️',
    color: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
  },
  {
    title: 'Software Engineer Intern Certificate',
    issuer: 'HackerRank',
    credential: 'SE Intern Verified',
    year: '2025',
    emoji: '🏅',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="certifications" className="bg-surface-800/30">
      <SectionHeader title="Certifications & Credentials" subtitle="Verified technical credentials in Cyber Security, Java, SQL, and Software Engineering." />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`glass border ${cert.border} rounded-2xl p-5 group hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl border ${cert.border}`}>
                  {cert.emoji}
                </div>
                <span className="text-[11px] font-mono text-gray-500">{cert.year}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-100 leading-snug">{cert.title}</h3>
              <p className={`text-xs font-semibold mt-1 ${cert.text}`}>{cert.issuer}</p>
            </div>
            
            <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-white/5">
              <span className="text-[11px] font-mono text-gray-400">{cert.credential}</span>
              <div className="flex items-center gap-1 text-[11px] text-emerald-400">
                <FiCheckCircle size={12} />
                <span>Verified</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
