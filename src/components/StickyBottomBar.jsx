import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatINRCompact } from '../utils/chargesCalculator'

export default function StickyBottomBar({ result, isVisible }) {
  if (!result) return null

  const { netPnL } = result
  const isProfit = netPnL >= 0
  const isNeutral = netPnL === 0

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none"
        >
          <div className="max-w-lg mx-auto">
            <div className="pointer-events-auto bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl shadow-2xl rounded-2xl p-4 flex items-center justify-between border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                  Net P&amp;L
                </span>
                <span className={`text-xl font-extrabold ${
                  isNeutral ? 'text-slate-700 dark:text-slate-300' :
                  isProfit  ? 'text-green-600 dark:text-green-400' :
                              'text-red-500 dark:text-red-400'
                }`}>
                  {formatINRCompact(netPnL)}
                </span>
              </div>

              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isNeutral ? 'bg-slate-100 dark:bg-slate-700' :
                isProfit  ? 'bg-green-100 dark:bg-green-900/40' :
                            'bg-red-100 dark:bg-red-900/40'
              }`}>
                {isNeutral ? (
                  <Minus size={20} className="text-slate-500 dark:text-slate-400" />
                ) : isProfit ? (
                  <TrendingUp size={20} className="text-green-600 dark:text-green-400" />
                ) : (
                  <TrendingDown size={20} className="text-red-500 dark:text-red-400" />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
