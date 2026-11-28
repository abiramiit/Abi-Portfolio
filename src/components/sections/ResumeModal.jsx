import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiX, FiDownload, FiPrinter, FiCopy, FiCheck, FiExternalLink, 
  FiFileText, FiAward, FiBriefcase, FiBookOpen, FiCode, FiLayers, FiShield
} from 'react-icons/fi'
import confetti from 'canvas-confetti'

const MARKDOWN_RESUME = `# ABIRAMI S
**+91 6383610873 | abirami.s2024it@sece.ac.in | GitHub: github.com/abiramiit | LinkedIn: linkedin.com/in/abirami-s-7138a8332/ | LeetCode: leetcode.com/abiramiit**

---

### EDUCATION
- **B.Tech in Information Technology** | Sri Eshwar College of Engineering | 2024 – 2028 | **CGPA: 8.605 / 10.0**
- **Higher Secondary Certificate (HSC)** | Government Higher Secondary School | 2023 – 2024 | **Score: 92%**
- **Secondary School Leaving Certificate (SSLC)** | Government Higher Secondary School | 2021 – 2022 | **Score: 90%**

---

### TECHNICAL SKILLS
- **Languages:** JavaScript, TypeScript, Java, Python, SQL
- **Frontend:** React.js, HTML5, CSS3, Bootstrap, Tailwind CSS
- **Backend:** Node.js, Express.js, REST APIs
- **Databases:** MongoDB, MySQL
- **Applied ML / Systems:** Wav2Vec2, CNNs, ONNX quantization, WebRTC, WebSockets, Redis pub/sub

---

### INTERNSHIPS
**MERN Stack Developer Intern | I Genuine Technologies** (Dec 2025)
- Developed 8+ RESTful APIs (Node.js/Express.js) handling client-server communication; reduced average response time by ~25% through MongoDB query optimization.
- Built modular full-stack features across the MERN stack, increasing component reusability and cutting feature development time by 30%.
- Integrated React.js frontend with backend APIs enabling real-time UI updates; managed Git-based version control across a 5-engineer team, reducing merge conflicts by 40%.

**Cyber Security Intern | Internz Learn** (Aug 2025 – Sep 2025)
- Completed a one-month cybersecurity internship covering network security fundamentals, threat analysis, and vulnerability assessment.
- Studied risk management, cyber-attack mitigation strategies, and hands-on project implementation through mentor-guided sessions (Certificate ID: IL103240).

---

### PROJECTS
**Real-Time Deepfake / Voice-Clone Detector**
- *Tech Stack:* Wav2Vec2, Spectrogram-based CNNs, ONNX Runtime quantization, WebRTC
- *Problem & Approach:* Detects AI-cloned/synthetic voices during live calls as a scam-call defense mechanism — treats it as a binary classification problem (real vs. synthetic) processed on streaming audio rather than pre-recorded files.
- *Feature extraction:* Combines two complementary signal representations — Wav2Vec2 self-supervised embeddings (capture phonetic and prosodic patterns) and spectrograms (capture frequency-domain artifacts typical of vocoder-based voice synthesis) — feeding both into a CNN classifier.
- *Edge deployment:* Converts the trained model to ONNX format and applies quantization (e.g., INT8) to shrink model size and cut inference time, so the classifier can run on resource-constrained edge hardware instead of relying on cloud GPU inference.
- *Real-time pipeline:* WebRTC captures and streams live audio in small frames during the call; frames are buffered and pushed through the inference pipeline continuously, so detection runs concurrently with the call instead of as a post-call batch check.

**Real-Time Multiplayer Game Server with Lag Compensation**
- *Tech Stack:* WebSockets/UDP, Client-side prediction, Server reconciliation, Redis pub/sub
- *Problem & Approach:* Keeps every player's view of game state consistent despite network latency and jitter, without forcing a full round-trip to the server before a player's own actions appear to take effect.
- *Client-side prediction:* The client applies a player's input locally and renders the result immediately (speculatively), so movement feels instant instead of laggy while the authoritative server update is still in flight.
- *Server reconciliation:* The server computes the authoritative state from received inputs and sends corrections back; the client rolls back to the last confirmed state and re-applies any pending inputs on top of it, so corrections blend in smoothly instead of causing a visible "snap."
- *State sync at scale:* Redis pub/sub broadcasts state changes across server instances, letting the game server scale horizontally (multiple processes handling different rooms/shards) while staying in sync; WebSockets vs. UDP is chosen per message type — UDP for frequent, loss-tolerant position updates, WebSockets for reliable events like scoring.

**AWARE — Automated Pollution Warning and Evidence System**
- *Tech Stack:* ESP32-CAM, PMS7003/gas sensors, GPS, React, TypeScript, Node.js, WebSocket/REST, database, cloud
- *Problem & Approach:* Detects abnormal pollution events at industrial, dust-generating, and waste-burning hotspots by combining real-time pollutant measurements with camera evidence, GPS, and timestamps.
- *Evidence Pipeline:* Sensor anomaly → event validation → image capture → location/timestamp tagging → evidence package → backend → relevant authority dashboard.
- *Key Engineering Challenge:* Identified and solved the ESP32-CAM ADC2/Wi-Fi conflict by experimentally isolating the issue and integrating an ADS1115 external ADC through I2C.
- *Production Direction:* Independent 4G/LoRa connectivity, offline event buffering, reliable timestamps, solar/battery power, weatherproof deployment, and optional drone-based visual verification.

---

### ACHIEVEMENTS
- **Dell FutureMinds AI Hackathon 2026** — Cleared the first screening round and advanced to the Prototype Session from a large national applicant pool
- **Top 100 Finalist — AI for Social Impact Challenge 2026** (HCL Foundation × Startup TN), selected among 800+ teams | Anna University
- **Top 10 Finalist — SU Hacks 2026**
- **Participated — Agentica 2.0, 60-Hour Hackathon** | IIIT Sri City

---

### CERTIFICATIONS
- The Complete Java Programmer: Scratch to Advanced | Udemy, 2025
- Java Oracle Batch | Oracle, 2025
- SQL for Beginners | Udemy, 2025
- Software Engineer Intern Certificate | HackerRank, 2025
- Cyber Security Internship | Internz Learn, 2025 (Certificate ID: IL103240)

---

### COMPETITIVE PROGRAMMING
- **SkillRack:** 1,193+ problems solved
- **LeetCode:** 267+ problems solved
- **CodeChef:** 101+ problems solved
`

export default function ResumeModal({ isOpen, onClose, onToast }) {
  const [atsMode, setAtsMode] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    try {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } })
    } catch {}
    const a = document.createElement('a')
    a.href = '/resume.pdf'
    a.download = 'Abirami_S_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    if (onToast) onToast({ type: 'success', title: 'PDF Downloaded', message: 'Official ATS Resume saved to downloads.' })
  }

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(MARKDOWN_RESUME)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
    if (onToast) onToast({ type: 'success', title: 'Resume Copied!', message: 'Clean markdown copied to clipboard.' })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 print:p-0 print:bg-white print:fixed-none">
      <div className="relative w-full max-w-4xl bg-surface-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] print:max-h-none print:border-none print:shadow-none print:rounded-none print:bg-white">
        
        {/* Modal Toolbar (hidden in print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-surface-800 border-b border-white/10 print:hidden flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-brand-500/10 text-brand-400">
              <FiFileText size={18} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-gray-100 flex items-center gap-2">
                Executive ATS Resume
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  CGPA 8.605 Verified
                </span>
              </h2>
              <p className="text-[11px] text-gray-400">Abirami S — Full Stack & Applied ML / Systems</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* ATS Mode Toggle */}
            <button
              onClick={() => setAtsMode(!atsMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                atsMode 
                  ? 'bg-brand-500/20 text-brand-300 border-brand-500/40' 
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
              }`}
            >
              <FiShield size={13} />
              {atsMode ? 'ATS Clean Mode ON' : 'Designer Mode'}
            </button>

            {/* Copy Markdown */}
            <button
              onClick={handleCopyMarkdown}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all flex items-center gap-1.5"
            >
              {copied ? <FiCheck size={13} className="text-emerald-400" /> : <FiCopy size={13} />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>

            {/* Print */}
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all flex items-center gap-1.5"
            >
              <FiPrinter size={13} />
              Print / Save PDF
            </button>

            {/* Download */}
            <button
              onClick={handleDownload}
              className="btn-primary !py-1.5 !px-3.5 !text-xs !rounded-lg"
            >
              <FiDownload size={13} />
              Download PDF
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all ml-1"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className={`overflow-y-auto p-6 sm:p-10 flex-1 ${
          atsMode 
            ? 'bg-white text-gray-900 font-sans print:p-0' 
            : 'bg-surface-900 text-gray-100 print:bg-white print:text-gray-900'
        }`}>
          {/* Resume Paper Container */}
          <div className="max-w-3xl mx-auto space-y-6 print:space-y-4">
            
            {/* Header */}
            <div className={`text-center pb-4 border-b ${atsMode ? 'border-gray-300' : 'border-white/10 print:border-gray-300'}`}>
              <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                atsMode ? 'text-gray-900' : 'gradient-text print:text-gray-900'
              }`}>
                ABIRAMI S
              </h1>
              <div className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs mt-2 ${
                atsMode ? 'text-gray-700' : 'text-gray-300 print:text-gray-700'
              }`}>
                <a href="tel:+916383610873" className="hover:underline">+91 6383610873</a>
                <span>|</span>
                <a href="mailto:abirami.s2024it@sece.ac.in" className="hover:underline">abirami.s2024it@sece.ac.in</a>
                <span>|</span>
                <a href="https://github.com/abiramiit" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
                <span>|</span>
                <a href="https://linkedin.com/in/abirami-s-7138a8332/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
                <span>|</span>
                <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="hover:underline">LeetCode</a>
              </div>
            </div>

            {/* Education */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Education
              </h2>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                      B.Tech in Information Technology | Sri Eshwar College of Engineering
                    </span>
                    <span className="font-mono text-gray-500">2024 – 2028</span>
                  </div>
                  <p className="font-semibold text-emerald-500 print:text-gray-900 mt-0.5">CGPA: 8.605 / 10.0</p>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span>Higher Secondary Certificate (HSC) | Government Higher Secondary School</span>
                  <span className="font-mono text-gray-500">2023 – 2024 | Score: 92%</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span>Secondary School Leaving Certificate (SSLC) | Government Higher Secondary School</span>
                  <span className="font-mono text-gray-500">2021 – 2022 | Score: 90%</span>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Technical Skills
              </h2>
              <div className="grid gap-1.5 text-xs">
                {[
                  { label: 'Languages', value: 'JavaScript, TypeScript, Java, Python, SQL' },
                  { label: 'Frontend', value: 'React.js, HTML5, CSS3, Bootstrap, Tailwind CSS' },
                  { label: 'Backend', value: 'Node.js, Express.js, REST APIs' },
                  { label: 'Databases', value: 'MongoDB, MySQL' },
                  { label: 'Applied ML / Systems', value: 'Wav2Vec2, CNNs, ONNX quantization, WebRTC, WebSockets, Redis pub/sub' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2">
                    <span className={`font-semibold sm:w-44 flex-shrink-0 ${
                      atsMode ? 'text-gray-900' : 'text-gray-200 print:text-gray-900'
                    }`}>
                      • {label}:
                    </span>
                    <span className={atsMode ? 'text-gray-700' : 'text-gray-300 print:text-gray-700'}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Internships */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Internships
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                      MERN Stack Developer Intern | I Genuine Technologies
                    </h3>
                    <span className="font-mono text-gray-500">Dec 2025</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-gray-700 dark:text-gray-300 print:text-gray-700">
                    <li>Developed 8+ RESTful APIs (Node.js/Express.js) handling client-server communication; reduced average response time by ~25% through MongoDB query optimization.</li>
                    <li>Built modular full-stack features across the MERN stack, increasing component reusability and cutting feature development time by 30%.</li>
                    <li>Integrated React.js frontend with backend APIs enabling real-time UI updates; managed Git-based version control across a 5-engineer team, reducing merge conflicts by 40%.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                      Cyber Security Intern | Internz Learn
                    </h3>
                    <span className="font-mono text-gray-500">Aug 2025 – Sep 2025</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-gray-700 dark:text-gray-300 print:text-gray-700">
                    <li>Completed a one-month cybersecurity internship covering network security fundamentals, threat analysis, and vulnerability assessment.</li>
                    <li>Studied risk management, cyber-attack mitigation strategies, and hands-on project implementation through mentor-guided sessions (Certificate ID: IL103240).</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Projects
              </h2>
              <div className="space-y-3.5 text-xs">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                    Real-Time Deepfake / Voice-Clone Detector
                  </h3>
                  <p className="font-mono text-[11px] text-purple-600 dark:text-purple-300 print:text-gray-700">
                    Tech Stack: Wav2Vec2, Spectrogram-based CNNs, ONNX Runtime quantization, WebRTC
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-gray-700 dark:text-gray-300 print:text-gray-700">
                    <li><strong>Problem & Approach:</strong> Detects AI-cloned/synthetic voices during live calls as a scam-call defense mechanism — treats it as a binary classification problem (real vs. synthetic) processed on streaming audio rather than pre-recorded files.</li>
                    <li><strong>Feature extraction:</strong> Combines two complementary signal representations — Wav2Vec2 self-supervised embeddings and spectrograms — feeding both into a CNN classifier.</li>
                    <li><strong>Edge deployment:</strong> Converts trained model to ONNX format and applies INT8 quantization to shrink model size and cut inference time for resource-constrained edge hardware.</li>
                    <li><strong>Real-time pipeline:</strong> WebRTC captures and streams live audio in small frames continuously, running concurrently with calls rather than post-call batch checks.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                    Real-Time Multiplayer Game Server with Lag Compensation
                  </h3>
                  <p className="font-mono text-[11px] text-blue-600 dark:text-blue-300 print:text-gray-700">
                    Tech Stack: WebSockets/UDP, Client-side prediction, Server reconciliation, Redis pub/sub
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-gray-700 dark:text-gray-300 print:text-gray-700">
                    <li><strong>Problem & Approach:</strong> Keeps every player's view of game state consistent despite network latency and jitter, without forcing a full round-trip to the server.</li>
                    <li><strong>Client-side prediction:</strong> The client applies player input locally and renders speculatively, so movement feels instantaneous while authoritative server updates are in flight.</li>
                    <li><strong>Server reconciliation:</strong> Server computes authoritative state and sends corrections; client rolls back and re-applies pending inputs smoothly.</li>
                    <li><strong>State sync at scale:</strong> Redis pub/sub broadcasts state changes across server shards; UDP handles frequent position updates, WebSockets handle reliable scoring.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 print:text-gray-900">
                    AWARE — Automated Pollution Warning and Evidence System
                  </h3>
                  <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-300 print:text-gray-700">
                    Tech Stack: ESP32-CAM, PMS7003/gas sensors, GPS, React, TypeScript, Node.js, WebSocket/REST, database, cloud
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-gray-700 dark:text-gray-300 print:text-gray-700">
                    <li><strong>Problem & Approach:</strong> Detects abnormal pollution events at industrial and waste-burning hotspots by combining real-time pollutant measurements with camera evidence, GPS, and timestamps.</li>
                    <li><strong>Evidence Pipeline:</strong> Sensor anomaly → event validation → image capture → location/timestamp tagging → evidence package → authority dashboard.</li>
                    <li><strong>Key Engineering Challenge:</strong> Identified and solved ESP32-CAM ADC2/Wi-Fi conflict by integrating an ADS1115 external ADC through I2C.</li>
                    <li><strong>Production Direction:</strong> Independent 4G/LoRa connectivity, offline event buffering, reliable timestamps, solar/battery power, and weatherproof deployment.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Achievements
              </h2>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-gray-700 dark:text-gray-300 print:text-gray-700">
                <li><strong>Dell FutureMinds AI Hackathon 2026</strong> — Cleared the first screening round and advanced to the Prototype Session from a large national applicant pool.</li>
                <li><strong>Top 100 Finalist — AI for Social Impact Challenge 2026</strong> (HCL Foundation × Startup TN), selected among 800+ teams | Anna University.</li>
                <li><strong>Top 10 Finalist — SU Hacks 2026</strong>.</li>
                <li><strong>Participated — Agentica 2.0</strong>, 60-Hour Hackathon | IIIT Sri City.</li>
              </ul>
            </section>

            {/* Certifications */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Certifications
              </h2>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-gray-700 dark:text-gray-300 print:text-gray-700">
                <li>The Complete Java Programmer: Scratch to Advanced | Udemy, 2025</li>
                <li>Java Oracle Batch | Oracle, 2025</li>
                <li>SQL for Beginners | Udemy, 2025</li>
                <li>Software Engineer Intern Certificate | HackerRank, 2025</li>
                <li>Cyber Security Internship | Internz Learn, 2025 (ID: IL103240)</li>
              </ul>
            </section>

            {/* Competitive Programming */}
            <section>
              <h2 className={`text-xs font-bold uppercase tracking-wider mb-2.5 border-b pb-1 ${
                atsMode ? 'text-gray-900 border-gray-300' : 'text-brand-300 border-white/10 print:text-gray-900 print:border-gray-300'
              }`}>
                Competitive Programming
              </h2>
              <div className="flex flex-wrap gap-4 text-xs font-semibold">
                <span className="p-2 rounded bg-white/5 border border-white/10">
                  SkillRack: <span className="text-cyan-400 font-mono">1,193+ problems solved</span>
                </span>
                <span className="p-2 rounded bg-white/5 border border-white/10">
                  LeetCode: <span className="text-yellow-400 font-mono">267+ problems solved</span>
                </span>
                <span className="p-2 rounded bg-white/5 border border-white/10">
                  CodeChef: <span className="text-amber-400 font-mono">101+ problems solved</span>
                </span>
              </div>
            </section>

          </div>
        </div>

      </div>
    </div>
  )
}
