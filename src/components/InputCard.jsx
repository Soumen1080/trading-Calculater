import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { BROKER_LIST, SEGMENTS } from '../utils/chargesCalculator'

const BROKER_LOGOS = {
  zerodha:  '🔵',
  upstox:   '🟣',
  angelone: '🔴',
  indmoney: '🟢',
  shoonya:  '⚪',
}

export default function InputCard({ values, onChange }) {
  const { buyPrice, sellPrice, quantity, segment, broker } = values

  const handle = (key) => (e) => onChange({ ...values, [key]: e.target.value })
  const setSegment = (s) => onChange({ ...values, segment: s })
  const setBroker = (b) => onChange({ ...values, broker: b })

  return (
    <div className="card space-y-5">
      {/* Segment Tabs */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2.5">Segment</p>
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
          {SEGMENTS.map((seg) => (
            <button
              key={seg.key}
              onClick={() => setSegment(seg.key)}
              className={`tab-btn ${segment === seg.key ? 'active' : ''}`}
            >
              {seg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Inputs */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-1.5">
            Buy Price
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">₹</span>
            <input
              id="buyPrice"
              type="number"
              inputMode="decimal"
              placeholder="0.00"
              value={buyPrice}
              onChange={handle('buyPrice')}
              className="input-field pl-8"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-1.5">
            Sell Price
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">₹</span>
            <input
              id="sellPrice"
              type="number"
              inputMode="decimal"
              placeholder="0.00"
              value={sellPrice}
              onChange={handle('sellPrice')}
              className="input-field pl-8"
            />
          </div>
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-1.5">
          Quantity (shares / lots)
        </label>
        <input
          id="quantity"
          type="number"
          inputMode="numeric"
          placeholder="1"
          value={quantity}
          onChange={handle('quantity')}
          className="input-field"
        />
      </div>

      {/* Broker Selector */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2.5">Broker</p>
        <div className="grid grid-cols-5 gap-1.5">
          {BROKER_LIST.map((b) => (
            <motion.button
              key={b.key}
              whileTap={{ scale: 0.93 }}
              onClick={() => setBroker(b.key)}
              className={`
                flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl text-[11px] font-semibold transition-all duration-200
                ${broker === b.key
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-blue-900/40'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}
              `}
            >
              <span className="text-lg leading-none">{BROKER_LOGOS[b.key]}</span>
              <span className="leading-none text-center">{b.name.split(' ')[0]}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
