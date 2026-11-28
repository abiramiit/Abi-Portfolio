import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiBriefcase, FiCalendar, FiShield, FiTrendingDown, FiCode } from 'react-icons/fi'

const experiences = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'I Genuine Technologies',
    period: 'December 2025',
    type: 'Internship',
    icon: <FiCode size={20} />,
    color: 'from-brand-500/20 to-violet-500/20',
    border: 'border-brand-500/30',
    accent: 'text-brand-400',
    highlights: [
      'Developed 8+ RESTful APIs (Node.js/Express.js) handling client-server communication; reduced average response time by ~25% through MongoDB query optimization.',
      'Built modular full-stack features across the MERN stack, increasing component reusability and cutting feature development time by 30%.',
      'Integrated React.js frontend with backend APIs enabling real-time UI updates; managed Git-based version control across a 5-engineer team, reducing merge conflicts by 40%.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git', 'GitHub'],
  },
  {
    role: 'Cyber Security Intern',
    company: 'Internz Learn',
    period: 'Aug 2025 – Sep 2025',
    type: 'Internship',
    credentialId: 'Certificate ID: IL103240',
    icon: <FiShield size={20} />,
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    accent: 'text-cyan-400',
    highlights: [
      'Completed a one-month cybersecurity internship covering network security fundamentals, threat analysis, and vulnerability assessment.',
      'Studied risk management, cyber-attack mitigation strategies, and hands-on project implementation through mentor-guided sessions.',
      'Awarded verified completion credential under Certificate ID: IL103240.',
    ],
    tech: ['Network Security', 'Threat Analysis', 'Vulnerability Assessment', 'Risk Mitigation'],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <SectionWrapper id="experience">
      <SectionHeader title="Work Experience" subtitle="Professional software engineering and cybersecurity internships." />
      <div ref={ref} className="max-w-3xl mx-auto space-y-6">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`card relative overflow-hidden group border ${exp.border}`}
          >
            {/* Top gradient bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${exp.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

            <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} border ${exp.border} flex items-center justify-center ${exp.accent} flex-shrink-0`}>
                  {exp.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-100">{exp.role}</h3>
                  <p className={`${exp.accent} text-sm font-medium`}>{exp.company}</p>
                  {exp.credentialId && (
                    <span className="inline-block mt-1 text-[11px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {exp.credentialId}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                  <FiCalendar size={12} /> {exp.period}
                </span>
                <span className="tag">{exp.type}</span>
              </div>
            </div>

            <ul className="space-y-2 mb-5">
              {exp.highlights.map((h, j) => (
                <li key={j} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                  <span className={`w-1.5 h-1.5 rounded-full ${exp.accent.replace('text-', 'bg-')} mt-1.5 flex-shrink-0`} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
              {exp.tech.map(t => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/10 font-mono">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
