import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { calculate } from './utils/chargesCalculator'
import { useTheme } from './hooks/useTheme'

import Header from './components/Header'
import InputCard from './components/InputCard'
import ResultCard from './components/ResultCard'
import ChargesBreakdown from './components/ChargesBreakdown'
import PriceSlider from './components/PriceSlider'
import StickyBottomBar from './components/StickyBottomBar'

export default function App() {
  const { dark, toggleTheme } = useTheme()

  const [values, setValues] = useState({
    buyPrice: '',
    sellPrice: '',
    quantity: '',
    segment: 'intraday',
    broker: 'zerodha',
  })

  // We keep a separate piece of state for the slider to quickly simulate sell price
  // But we sync it with values.sellPrice when manually typed.
  const [sliderPrice, setSliderPrice] = useState('')

  useEffect(() => {
    // If user types a sell price, sync slider
    setSliderPrice(values.sellPrice)
  }, [values.sellPrice])

  const handleSliderChange = (newPrice) => {
    setSliderPrice(newPrice)
    setValues((prev) => ({ ...prev, sellPrice: newPrice }))
  }

  // Live calculation
  const result = useMemo(() => calculate(values), [values])

  // Sticky bottom bar visibility
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // If we scroll past 400px (approx where ResultCard ends), show sticky bar
      setShowSticky(window.scrollY > 400 && result !== null)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [result])

  return (
    <div className="min-h-screen pb-32 transition-colors duration-300">
      <Header dark={dark} toggleTheme={toggleTheme} />

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <InputCard values={values} onChange={setValues} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <ResultCard result={result} />
        </motion.div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="space-y-6"
          >
            <PriceSlider
              buyPrice={values.buyPrice}
              currentSellPrice={sliderPrice}
              onChange={handleSliderChange}
            />
            <ChargesBreakdown breakdown={result.breakdown} />
          </motion.div>
        )}
      </main>

      <StickyBottomBar result={result} isVisible={showSticky} />
    </div>
  )
}
