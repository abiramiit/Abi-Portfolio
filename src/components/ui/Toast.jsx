import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCheck, FiInfo, FiAlertCircle } from 'react-icons/fi'

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => {
      onClose()
    }, toast.duration || 3000)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-800/95 border border-brand-500/30 text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center flex-shrink-0">
            {toast.type === 'error' ? (
              <FiAlertCircle size={16} className="text-red-400" />
            ) : toast.type === 'info' ? (
              <FiInfo size={16} className="text-cyan-400" />
            ) : (
              <FiCheck size={16} className="text-emerald-400" />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-200">{toast.title || 'Notification'}</p>
            {toast.message && <p className="text-xs text-gray-400 mt-0.5">{toast.message}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
