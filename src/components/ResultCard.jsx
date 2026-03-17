import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatINR, formatINRCompact } from '../utils/chargesCalculator'

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="card flex flex-col items-center justify-center py-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
          <TrendingUp size={24} className="text-slate-300 dark:text-slate-600" />
        </div>
        <p className="text-sm font-medium text-slate-400">Enter buy price & quantity</p>
        <p className="text-xs text-slate-300 dark:text-slate-600 mt-1">Results appear instantly</p>
      </div>
    )
  }

  const { grossPnL, netPnL, totalCharges } = result
  const isProfit = netPnL >= 0
  const isNeutral = netPnL === 0

  const color = isNeutral ? 'slate' : isProfit ? 'green' : 'red'
  const gradients = {
    green: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/20',
    red:   'from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/20',
    slate: 'from-slate-50 to-slate-100 dark:from-slate-800/30 dark:to-slate-800/20',
  }
  const borderColors = {
    green: 'border-green-200 dark:border-green-800/40',
    red:   'border-red-200 dark:border-red-800/40',
    slate: 'border-slate-200 dark:border-slate-700',
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={color}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className={`rounded-2xl bg-gradient-to-br ${gradients[color]} border ${borderColors[color]} p-5 shadow-card dark:shadow-card-dark`}
      >
        {/* Net P&L — hero number */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-center gap-2 mb-1">
            {isNeutral ? (
              <Minus size={16} className="text-slate-400" />
            ) : isProfit ? (
              <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
            ) : (
              <TrendingDown size={16} className="text-red-500 dark:text-red-400" />
            )}
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Net P&amp;L</span>
          </div>
          <motion.p
            key={netPnL}
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            className={`text-4xl font-extrabold tracking-tight ${
              isNeutral ? 'text-slate-700 dark:text-slate-300' :
              isProfit  ? 'text-green-600 dark:text-green-400' :
                          'text-red-500 dark:text-red-400'
            }`}
          >
            {formatINRCompact(netPnL)}
          </motion.p>
          <span className={`text-xs font-medium mt-1 inline-block px-2.5 py-0.5 rounded-full ${
            isNeutral ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' :
            isProfit  ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400' :
                        'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
          }`}>
            {isNeutral ? 'Break Even' : isProfit ? '▲ Profit' : '▼ Loss'}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-200/70 dark:bg-slate-700/50 mb-4" />

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox
            label="Gross P&L"
            value={formatINR(grossPnL)}
            positive={grossPnL >= 0}
          />
          <StatBox
            label="Total Charges"
            value={formatINR(totalCharges)}
            neutral
          />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

function StatBox({ label, value, positive, neutral }) {
  return (
    <div className="bg-white/70 dark:bg-slate-800/60 rounded-xl px-4 py-3">
      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className={`text-base font-bold ${
        neutral    ? 'text-slate-700 dark:text-slate-200' :
        positive   ? 'text-green-600 dark:text-green-400' :
                     'text-red-500 dark:text-red-400'
      }`}>
        {value}
      </p>
    </div>
  )
}
