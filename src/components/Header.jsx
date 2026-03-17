import { Sun, Moon, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Header({ dark, toggleTheme }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md">
            <TrendingUp size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold text-slate-900 dark:text-white leading-none">
              Charges Calculator
            </h1>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium tracking-wide">
              Intraday · Delivery · F&amp;O
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
          aria-label="Toggle dark mode"
        >
          <motion.div
            key={dark ? 'moon' : 'sun'}
            initial={{ rotate: -30, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 30, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {dark ? (
              <Sun size={16} className="text-amber-400" />
            ) : (
              <Moon size={16} className="text-slate-600" />
            )}
          </motion.div>
        </motion.button>
      </div>
    </header>
  )
}
