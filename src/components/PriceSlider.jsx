import { motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

export default function PriceSlider({ buyPrice, currentSellPrice, onChange }) {
  const bp = parseFloat(buyPrice)

  // Only show slider if buy price > 0
  if (!bp || bp <= 0) return null

  // Slider range: -20% to +20% of buy price
  const min = Math.max(0.05, bp * 0.8)
  const max = bp * 1.2
  // We want to snap to nearest 0.05
  const step = 0.05

  const currentSP = parseFloat(currentSellPrice) || bp
  const diff = currentSP - bp
  const percentDiff = (bp > 0) ? ((diff / bp) * 100) : 0

  return (
    <div className="card w-full py-4 mt-2">
      <div className="flex items-center justify-between mb-4">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <MoveHorizontal size={14} />
          Simulate Sell Price
        </label>
        <div className="text-right">
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
            ₹{currentSP.toFixed(2)}
          </span>
          {diff !== 0 && (
            <span className={`ml-2 text-xs font-semibold ${diff > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {diff > 0 ? '+' : ''}{percentDiff.toFixed(2)}% (₹{Math.abs(diff).toFixed(2)})
            </span>
          )}
        </div>
      </div>

      <div className="relative pt-2 pb-1 px-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentSellPrice || bp}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full"
        />

        {/* Min/Max Labels */}
        <div className="flex justify-between mt-3 text-[10px] font-semibold text-slate-400">
          <span>-20% (₹{min.toFixed(1)})</span>
          <span>Buy: ₹{bp.toFixed(1)}</span>
          <span>+20% (₹{max.toFixed(1)})</span>
        </div>
      </div>
    </div>
  )
}
