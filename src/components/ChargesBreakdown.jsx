import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Info } from 'lucide-react'
import { formatINR } from '../utils/chargesCalculator'

export default function ChargesBreakdown({ breakdown }) {
  const [isOpen, setIsOpen] = useState(false)

  if (!breakdown) return null

  const items = [
    { label: 'Brokerage', value: breakdown.brokerage, desc: 'Charges by the broker' },
    { label: 'STT / CTT', value: breakdown.stt, desc: 'Securities Transaction Tax' },
    { label: 'Exchange Charges', value: breakdown.exchange, desc: 'NSE/BSE transaction fees' },
    { label: 'GST', value: breakdown.gst, desc: '18% on (Brokerage + Exchange tx charge)' },
    { label: 'SEBI Charges', value: breakdown.sebi, desc: '₹10 per crore turnover' },
    { label: 'Stamp Duty', value: breakdown.stamp, desc: 'Govt. stamp duty on buy side' },
  ]

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Info size={14} className="text-slate-500 dark:text-slate-400" />
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Charges Breakdown
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={18} className="text-slate-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-1">
              {items.map((item, i) => (
                <div key={i} className="charge-row">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-300">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">
                    {formatINR(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
