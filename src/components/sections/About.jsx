import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiCode, FiCpu, FiDatabase, FiRadio, FiShield } from 'react-icons/fi'

const highlights = [
  { icon: <FiRadio size={20} />, label: 'Applied ML & Systems', desc: 'Wav2Vec2, ONNX & WebSockets' },
  { icon: <FiCpu size={20} />, label: 'High-Volume Solver', desc: '1,193+ SkillRack & 267+ LC' },
  { icon: <FiCode size={20} />, label: 'Full Stack MERN', desc: 'React, Node.js, Express, Mongo' },
  { icon: <FiShield size={20} />, label: 'Cyber Security', desc: 'Threat Analysis & Mitigation' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <SectionWrapper id="about">
      <SectionHeader title="About Me" subtitle="A passionate engineer building real-time systems, applied ML pipelines, and full-stack solutions." />
      <div ref={ref} className="grid lg:grid-cols-5 gap-10 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-3 space-y-5"
        >
          <p className="text-gray-300 text-base leading-relaxed">
            I'm <span className="text-brand-400 font-semibold">Abirami S</span>, a B.Tech Information Technology student at Sri Eshwar College of Engineering (<span className="text-emerald-400 font-semibold font-mono">CGPA: 8.605 / 10.0</span>). I specialize in <span className="text-brand-400 font-semibold">Full Stack MERN development</span>, <span className="text-brand-400 font-semibold">Applied Machine Learning</span>, and <span className="text-brand-400 font-semibold">Distributed Real-Time Systems</span>.
          </p>
          <p className="text-gray-400 text-base leading-relaxed">
            My engineering work ranges from constructing real-time AI scam-call defense systems with Wav2Vec2 and ONNX edge quantization, to developing low-latency multiplayer game servers using WebSockets, client-side prediction, and Redis pub/sub. I also design hardware-integrated environmental telemetry systems on ESP32.
          </p>
          <p className="text-gray-400 text-base leading-relaxed">
            I am a high-volume algorithmic problem solver with <span className="text-cyan-400 font-semibold font-mono">1,193+ problems solved</span> on SkillRack and <span className="text-yellow-400 font-semibold font-mono">267+ problems solved</span> on LeetCode. Selected for the Dell FutureMinds AI Hackathon 2026 Prototype Session and top 100 finalist in the AI for Social Impact Challenge.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {['JavaScript', 'TypeScript', 'Java', 'Python', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'WebSockets', 'Redis', 'Wav2Vec2', 'ONNX'].map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </motion.div>

        {/* Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-2 grid grid-cols-2 gap-4"
        >
          {highlights.map(({ icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="card flex flex-col gap-3 group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 group-hover:bg-brand-500/20 transition-colors">
                {icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-200">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
