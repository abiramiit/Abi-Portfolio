import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'Waste Management System',
    subtitle: 'Reducing Food Waste, Fighting Hunger',
    description: 'A platform that bridges food donors with orphanages, assigning nearest delivery agents and sending partner delivery notifications to minimize food waste.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    features: [
      'Bridges food donors with orphanages',
      'Partner delivery notifications',
      'Assigns nearest delivery agents',
      'Reduces food waste effectively',
    ],
    emoji: '♻️',
    color: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/20',
    accent: 'text-green-400',
<<<<<<< HEAD
    github: null,
    demo: null,
=======
    github: '#',
    demo: '#',
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
  },
  {
    title: 'Quiz Application',
    subtitle: 'Interactive Learning Platform',
    description: 'An interactive quiz platform with predefined question banks, instant feedback, and performance tracking to enhance learning outcomes.',
    tech: ['Java', 'HTML', 'CSS', 'MySQL'],
    features: [
      'Predefined question banks',
      'Instant feedback system',
      'Performance tracking dashboard',
    ],
    emoji: '🧠',
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
<<<<<<< HEAD
    github: null,
    demo: null,
=======
    github: '#',
    demo: '#',
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
  },
  {
    title: 'Event Reminder System',
    subtitle: 'Email Notification Application',
    description: 'An automated scheduling system that sends email reminders for upcoming events and deadlines using JavaMail API integration.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'JavaMail API'],
    features: [
      'Schedule event reminders',
      'Automated email notifications',
      'Deadline tracking & alerts',
    ],
    emoji: '📅',
    color: 'from-violet-500/20 to-purple-500/20',
    border: 'border-violet-500/20',
    accent: 'text-violet-400',
<<<<<<< HEAD
    github: null,
    demo: null,
  },
  {
    title: 'TestGenie',
    subtitle: 'AI Developer Tool',
    description: 'An AI-powered test case generation platform that automatically creates unit and functional test cases in real time as developers write code, improving software quality and reducing testing effort.',
    tech: ['React', 'TypeScript', 'AI Integration', 'Node.js'],
    features: [
      'Real-time test case generation',
      'Unit & functional test support',
      'Continuous code analysis',
      'Reduces testing effort',
    ],
    emoji: '🤖',
    color: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/20',
    accent: 'text-yellow-400',
    github: null,
    demo: null,
  },
  {
    title: 'Civic Complaint Management',
    subtitle: 'Smart Governance / CivicTech',
    description: 'A smart civic platform that lets citizens report public issues by uploading photos. Complaints appear on an admin dashboard with location details for quick prioritization and resolution.',
    tech: ['React', 'TypeScript', 'Node.js', 'Dashboard', 'Image Upload'],
    features: [
      'Photo-based complaint reporting',
      'Admin dashboard with location',
      'Complaint prioritization',
      'Improved public transparency',
    ],
    emoji: '🏛️',
    color: 'from-teal-500/20 to-cyan-500/20',
    border: 'border-teal-500/20',
    accent: 'text-teal-400',
    github: null,
    demo: null,
  },
  {
    title: 'BridgeBot',
    subtitle: 'AI Communication Platform',
    description: 'A multilingual broadcast platform where a supervisor creates a room and participants join with a code, receiving messages translated into their preferred language in real time.',
    tech: ['React', 'TypeScript', 'Supabase Realtime', 'AI Translation', 'Text-to-Speech'],
    features: [
      'Supervisor broadcast room',
      'Unique room code system',
      'Real-time AI translation',
      'Multiple language support',
    ],
    emoji: '🌐',
    color: 'from-brand-500/20 to-indigo-500/20',
    border: 'border-brand-500/20',
    accent: 'text-brand-400',
    github: null,
    demo: 'https://bridge-bot-blue.vercel.app/',
  },
  {
    title: 'RoomieConnect',
    subtitle: 'Social Platform',
    description: 'Helps users find compatible roommates by comparing daily routines, lifestyle preferences, habits, and other factors, with smart matching and in-app communication.',
    tech: ['React', 'TypeScript', 'Firebase', 'Supabase', 'Tailwind CSS'],
    features: [
      'Smart matching algorithm',
      'Compatibility score',
      'Lifestyle comparison',
      'In-app chat system',
    ],
    emoji: '🏠',
    color: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-500/20',
    accent: 'text-pink-400',
    github: null,
    demo: 'https://roomieconnect-v2.vercel.app/',
  },
  {
    title: 'DevTrails ShieldGig',
    subtitle: 'InsurTech',
    description: 'An insurance platform for gig and delivery workers offering affordable plans based on monthly investment and delivery performance, providing financial protection during unstable income periods.',
    tech: ['React', 'TypeScript', 'Node.js', 'Dashboard'],
    features: [
      'Insurance plan calculator',
      'Income protection coverage',
      'Gig worker dashboard',
      'Claim management system',
    ],
    emoji: '🛡️',
    color: 'from-amber-500/20 to-yellow-500/20',
    border: 'border-amber-500/20',
    accent: 'text-amber-400',
    github: null,
    demo: 'https://devtrails-app-final.vercel.app/',
=======
    github: '#',
    demo: '#',
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
  },
]

export default function Projects() {
<<<<<<< HEAD
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
=======
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567

  return (
    <SectionWrapper id="projects" className="bg-surface-800/30">
      <SectionHeader title="Projects" subtitle="Things I've built that solve real-world problems." />
      <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
<<<<<<< HEAD
            transition={{ duration: 0.6, delay: i * 0.08 }}
=======
            transition={{ duration: 0.6, delay: i * 0.12 }}
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
            className={`glass rounded-2xl overflow-hidden border ${p.border} group hover:shadow-glow transition-all duration-300 flex flex-col`}
          >
            {/* Header */}
            <div className={`p-6 pb-4 bg-gradient-to-br ${p.color}`}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{p.emoji}</span>
                <div className="flex gap-2">
<<<<<<< HEAD
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                      title="View on GitHub"
                    >
                      <FiGithub size={16} />
                    </a>
                  )}
=======
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                    title="View on GitHub">
                    <FiGithub size={16} />
                  </a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                    title="Live Demo">
                    <FiExternalLink size={16} />
                  </a>
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
                </div>
              </div>
              <h3 className="text-base font-bold text-gray-100 leading-tight">{p.title}</h3>
              <p className={`text-xs font-medium mt-0.5 ${p.accent}`}>{p.subtitle}</p>
            </div>

            {/* Body */}
            <div className="p-6 pt-4 flex-1 flex flex-col gap-4">
              <p className="text-gray-400 text-sm leading-relaxed">{p.description}</p>

              {/* Features */}
              <ul className="space-y-1.5">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                    <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${p.accent.replace('text-', 'bg-')}`} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
<<<<<<< HEAD
              <div className="flex flex-wrap gap-1.5 pt-1">
=======
              <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
                {p.tech.map(t => (
                  <span key={t} className="tag text-xs">{t}</span>
                ))}
              </div>
<<<<<<< HEAD

              {/* View Project Button */}
              <div className="mt-auto pt-2">
                {p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 rounded-xl text-xs font-semibold border bg-gradient-to-br ${p.color} ${p.border} ${p.accent} hover:scale-[1.02] hover:shadow-card transition-all duration-300`}
                  >
                    <FiExternalLink size={13} /> View Project
                  </a>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/10 text-gray-600 bg-white/5 cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
=======
>>>>>>> c68d52e9ec929045d7356ef8cd099601727b9567
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
