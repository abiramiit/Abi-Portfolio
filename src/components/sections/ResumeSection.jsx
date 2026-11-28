import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { 
  FiFileText, FiDownload, FiMaximize2, FiPrinter, FiCheckCircle, 
  FiAward, FiCheck, FiCpu, FiCode, FiLayers, FiExternalLink, FiShield 
} from 'react-icons/fi'
import confetti from 'canvas-confetti'

export default function ResumeSection({ onOpenModal, onToast }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeTab, setActiveTab] = useState('summary')

  const handleDownload = () => {
    try {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } })
    } catch {}
    const a = document.createElement('a')
    a.href = '/resume.pdf'
    a.download = 'Abirami_S_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    if (onToast) onToast({ type: 'success', title: 'Resume Downloaded', message: 'Official ATS PDF downloaded successfully.' })
  }

  const handlePrint = () => {
    onOpenModal()
    setTimeout(() => {
      window.print()
    }, 400)
  }

  const metrics = [
    { label: 'Academic Standing', value: '8.605 CGPA', detail: 'B.Tech IT (2024–28)', icon: <FiAward size={18} />, color: 'from-blue-500/20 to-indigo-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
    { label: 'SkillRack Problems', value: '1,193+ Solved', detail: 'Continuous Problem Solving', icon: <FiCpu size={18} />, color: 'from-cyan-500/20 to-teal-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' },
    { label: 'LeetCode Solved', value: '267+ Solved', detail: 'Data Structures & Algorithms', icon: <FiCode size={18} />, color: 'from-yellow-500/20 to-orange-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
    { label: 'Dell AI Hackathon 2026', value: 'Prototype Adv.', detail: 'FutureMinds National Pool', icon: <FiAward size={18} />, color: 'from-purple-500/20 to-pink-500/20', text: 'text-purple-400', border: 'border-purple-500/30' },
  ]

  return (
    <SectionWrapper id="resume" className="bg-surface-800/40 relative">
      <SectionHeader 
        title="Curriculum Vitae" 
        subtitle="ATS-compliant executive resume, technical qualifications, and career accomplishments."
      />

      <div ref={ref} className="space-y-8">
        {/* Metric Badges Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`glass border ${m.border} rounded-2xl p-4 sm:p-5 flex flex-col justify-between group hover:scale-[1.02] transition-all`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`w-9 h-9 rounded-xl bg-gradient-to-br ${m.color} border ${m.border} flex items-center justify-center ${m.text}`}>
                  {m.icon}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                  Verified
                </span>
              </div>
              <div>
                <p className={`text-xl sm:text-2xl font-bold font-mono tracking-tight ${m.text}`}>{m.value}</p>
                <p className="text-xs font-semibold text-gray-200 mt-1">{m.label}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{m.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Resume Card Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
        >
          {/* Card Top Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6 bg-surface-900/80 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
                <FiFileText size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-100 flex items-center gap-2">
                  Abirami S — Official Verified Resume
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    CGPA 8.605
                  </span>
                </h3>
                <p className="text-xs text-gray-400">Software Engineer | Full Stack | Applied ML & Real-Time Systems</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                onClick={onOpenModal}
                className="btn-outline !py-2 !px-4 !text-xs !rounded-xl"
              >
                <FiMaximize2 size={13} />
                Open ATS Suite
              </button>
              <button
                onClick={handlePrint}
                className="btn-outline !py-2 !px-4 !text-xs !rounded-xl"
              >
                <FiPrinter size={13} />
                Print / Save PDF
              </button>
              <button
                onClick={handleDownload}
                className="btn-primary !py-2 !px-4 !text-xs !rounded-xl"
              >
                <FiDownload size={13} />
                Download PDF
              </button>
            </div>
          </div>

          {/* Quick Tabs */}
          <div className="flex border-b border-white/10 bg-white/[0.02] px-4 sm:px-6 overflow-x-auto">
            {[
              { id: 'summary', label: 'Executive Summary' },
              { id: 'skills', label: 'Skills & Stack' },
              { id: 'experience', label: 'Internships' },
              { id: 'projects', label: 'Core Projects' },
              { id: 'honors', label: 'Hackathons & Honors' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-4 text-xs font-semibold whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-brand-400 text-brand-400 bg-brand-500/5'
                    : 'border-transparent text-gray-400 hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Preview */}
          <div className="p-6 sm:p-8">
            {activeTab === 'summary' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <p className="text-sm text-gray-300 leading-relaxed max-w-4xl">
                  B.Tech Information Technology student at Sri Eshwar College of Engineering (<span className="text-emerald-400 font-semibold font-mono">CGPA: 8.605 / 10.0</span>) with hands-on internship experience in MERN stack development at I Genuine Technologies and Cyber Security at Internz Learn. Experienced in building streaming ML defense architectures with <span className="text-brand-400 font-semibold">Wav2Vec2 & ONNX quantization</span>, distributed multiplayer systems using <span className="text-brand-400 font-semibold">WebSockets & Redis pub/sub</span>, and IoT telemetry on <span className="text-brand-400 font-semibold">ESP32</span>. Solved <span className="text-cyan-400 font-semibold font-mono">1,193+ problems</span> on SkillRack and <span className="text-yellow-400 font-semibold font-mono">267+ problems</span> on LeetCode.
                </p>
                <div className="grid sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider mb-1">Target Roles</p>
                    <p className="text-xs text-gray-300">Software Engineer, Full Stack Developer, Systems / ML Engineer</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider mb-1">Internships Completed</p>
                    <p className="text-xs text-gray-300">I Genuine Technologies (MERN) & Internz Learn (Cyber Security)</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider mb-1">Hackathons</p>
                    <p className="text-xs text-gray-300">Dell FutureMinds, HCL Social Impact (Top 100), SU Hacks (Top 10)</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'skills' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'] },
                    { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'] },
                    { category: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'Git'] },
                    { category: 'Databases', items: ['MongoDB', 'MySQL'] },
                    { category: 'Applied ML / Systems', items: ['Wav2Vec2', 'CNNs', 'ONNX Quantization', 'WebRTC', 'WebSockets', 'Redis pub/sub'] },
                  ].map(g => (
                    <div key={g.category} className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-xs font-bold text-gray-200 mb-2">{g.category}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {g.items.map(it => (
                          <span key={it} className="text-[11px] px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 font-mono">
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'experience' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-gray-100">MERN Stack Developer Intern — I Genuine Technologies</h4>
                      <p className="text-xs text-brand-400 font-medium">Dec 2025</p>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      -25% Query Latency
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-gray-300 list-disc list-inside">
                    <li>Developed 8+ RESTful APIs (Node.js/Express.js) handling client-server communication; reduced average response time by ~25% through MongoDB query optimization.</li>
                    <li>Built modular full-stack features across the MERN stack, increasing component reusability and cutting feature development time by 30%.</li>
                    <li>Integrated React.js frontend with backend APIs enabling real-time UI updates; managed Git-based version control across a 5-engineer team, reducing merge conflicts by 40%.</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-gray-100">Cyber Security Intern — Internz Learn</h4>
                      <p className="text-xs text-cyan-400 font-medium">Aug 2025 – Sep 2025</p>
                    </div>
                    <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                      ID: IL103240
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-gray-300 list-disc list-inside">
                    <li>Completed a one-month cybersecurity internship covering network security fundamentals, threat analysis, and vulnerability assessment.</li>
                    <li>Studied risk management, cyber-attack mitigation strategies, and hands-on project implementation through mentor-guided sessions (Certificate ID: IL103240).</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'projects' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs font-bold text-gray-200">Real-Time Deepfake / Voice-Clone Detector</p>
                    <p className="text-[11px] text-purple-400 mt-1 font-mono">Wav2Vec2, CNNs, ONNX INT8, WebRTC</p>
                    <p className="text-xs text-gray-400 mt-2">Continuous binary classification on live streaming audio calls detecting synthetic voices.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs font-bold text-gray-200">Real-Time Multiplayer Game Server</p>
                    <p className="text-[11px] text-blue-400 mt-1 font-mono">WebSockets/UDP, Client Prediction, Redis</p>
                    <p className="text-xs text-gray-400 mt-2">Zero perceived latency lag compensation with server reconciliation and horizontal scaling.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs font-bold text-gray-200">AWARE — Pollution Warning & Evidence</p>
                    <p className="text-[11px] text-emerald-400 mt-1 font-mono">ESP32-CAM, PMS7003, ADS1115, React</p>
                    <p className="text-xs text-gray-400 mt-2">IoT sensor anomaly detection with camera evidence capture and authority dashboard.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'honors' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs font-bold text-gray-200">Dell FutureMinds AI Hackathon 2026</p>
                    <p className="text-xs text-blue-400 mt-0.5">Advanced to Prototype Session</p>
                    <p className="text-[11px] text-gray-400 mt-1">Cleared first screening round from a large national applicant pool.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="text-xs font-bold text-gray-200">AI for Social Impact Challenge 2026</p>
                    <p className="text-xs text-amber-400 mt-0.5">Top 100 Finalist</p>
                    <p className="text-[11px] text-gray-400 mt-1">Selected among 800+ teams by HCL Foundation × Startup TN at Anna University.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
