/**
 * Stock Charges Calculator — India
 * All rates are SEBI-mandated + broker-standard as of 2026
 */

function normalizeSegment(segment) {
  return segment === 'shortterm' ? 'delivery' : segment
}

// ─── Broker Brokerage Config ───────────────────────────────────────────────

const BROKERS = {
  zerodha: {
    name: 'Zerodha',
    intraday: { type: 'min', rate: 0.0003, flat: 20 },  // 0.03% or ₹20 (lower)
    delivery: { type: 'free' },
    futures:  { type: 'flat', flat: 20 },
    options:  { type: 'flat', flat: 20 },
  },
  upstox: {
    name: 'Upstox',
    intraday: { type: 'min', rate: 0.0005, flat: 20 },  // 0.05% or ₹20 (lower)
    delivery: { type: 'free' },
    futures:  { type: 'flat', flat: 20 },
    options:  { type: 'flat', flat: 20 },
  },
  angelone: {
    name: 'Angel One',
    intraday: { type: 'percent', rate: 0.0025 },         // 0.25%
    delivery: { type: 'percent', rate: 0.0025 },
    futures:  { type: 'flat', flat: 25 },
    options:  { type: 'flat', flat: 25 },
  },
  indmoney: {
    name: 'INDmoney',
    intraday: { type: 'flat', flat: 20 },
    delivery: { type: 'free' },
    futures:  { type: 'flat', flat: 20 },
    options:  { type: 'flat', flat: 20 },
  },
  shoonya: {
    name: 'Shoonya',
    intraday: { type: 'min', rate: 0.0003, flat: 5 },   // 0.03% or ₹5 (lower)
    delivery: { type: 'free' },
    futures:  { type: 'min', rate: 0.0003, flat: 5 },   // 0.03% or ₹5 (lower)
    options:  { type: 'flat', flat: 5 },
  },
}

// ─── Charge Rate Tables ────────────────────────────────────────────────────

const RATES = {
  // STT rates
  stt: {
    intraday:  { sell: 0.00025 },                       // 0.025% on sell
    delivery:  { buy: 0.001, sell: 0.001 },             // 0.1% on both sides
    shortterm: { buy: 0.001, sell: 0.001 },             // same as delivery
    futures:   { sell: 0.0001250 },                     // 0.0125% on sell
    options:   { sell: 0.000625 },                      // 0.0625% on sell premium
  },
  // Exchange transaction charges (NSE)
  exchange: {
    intraday:  0.0000345,                               // ~0.00345%
    delivery:  0.0000345,
    shortterm: 0.0000345,
    futures:   0.00001730,                              // ~0.00173%
    options:   0.00035,                                 // ~0.035%
  },
  // GST
  gst: 0.18,
  // SEBI turnover charge (₹10 per crore = 0.000001 = 1e-6 * 10 = 1e-5 per rupee)
  sebi: 0.000001,
  // Stamp duty (on buy side only)
  stamp: {
    intraday:  0.00003,                                 // 0.003%
    delivery:  0.00015,                                 // 0.015%
    shortterm: 0.00015,
    futures:   0.00002,                                 // 0.002%
    options:   0.00003,                                 // 0.003%
  },
}

// ─── Brokerage Calculation ─────────────────────────────────────────────────

function calcBrokerage(brokerKey, segment, buyValue, sellValue) {
  const broker = BROKERS[brokerKey]
  if (!broker) return 0
  const cfg = broker[normalizeSegment(segment)]
  if (!cfg) return 0

  // For intraday/delivery/shortterm we apply per-side; for F&O it's per order
  const isFO = segment === 'futures' || segment === 'options'

  const calcSide = (value, c) => {
    if (c.type === 'free') return 0
    if (c.type === 'flat') return c.flat
    if (c.type === 'percent') return value * c.rate
    if (c.type === 'min') return Math.min(value * c.rate, c.flat)
    return 0
  }

  if (isFO) {
    // Two orders: one buy + one sell
    return calcSide(buyValue, cfg) + calcSide(sellValue, cfg)
  }
  return calcSide(buyValue, cfg) + calcSide(sellValue, cfg)
}

// ─── Main Calculator ───────────────────────────────────────────────────────

export function calculate({ buyPrice, sellPrice, quantity, segment, broker }) {
  const bp = parseFloat(buyPrice) || 0
  const sp = parseFloat(sellPrice) || 0
  const qty = parseFloat(quantity) || 0

  if (bp <= 0 || qty <= 0) {
    return null
  }

  const chargeSegment = normalizeSegment(segment)

  const buyValue  = bp * qty
  const sellValue = sp * qty
  const turnover  = buyValue + sellValue

  const grossPnL = sellValue - buyValue

  // ── Brokerage ──
  const brokerage = calcBrokerage(broker, segment, buyValue, sellValue)

  // ── STT ──
  const sttRates = RATES.stt[chargeSegment] || {}
  let stt = 0
  if (sttRates.buy)  stt += buyValue  * sttRates.buy
  if (sttRates.sell) {
    // For options STT is on premium value only (already per share)
    stt += sellValue * sttRates.sell
  }

  // ── Exchange Transaction Charges ──
  const exchRate = RATES.exchange[chargeSegment] || 0
  const exchange = turnover * exchRate

  // ── GST (18% on brokerage + exchange charges) ──
  const gst = (brokerage + exchange) * RATES.gst

  // ── SEBI Charges ─── (₹10 per crore on turnover)
  const sebi = turnover * RATES.sebi

  // ── Stamp Duty (on buy value only) ──
  const stampRate = RATES.stamp[chargeSegment] || 0
  const stamp = buyValue * stampRate

  const totalCharges = brokerage + stt + exchange + gst + sebi + stamp
  const netPnL = grossPnL - totalCharges

  return {
    grossPnL,
    netPnL,
    totalCharges,
    breakdown: {
      brokerage,
      stt,
      exchange,
      gst,
      sebi,
      stamp,
    },
    turnover,
    buyValue,
    sellValue,
  }
}

// ─── Helpers ───────────────────────────────────────────────────────────────

export const BROKER_LIST = Object.entries(BROKERS).map(([key, val]) => ({
  key,
  name: val.name,
}))

export const SEGMENTS = [
  { key: 'intraday',  label: 'Intraday' },
  { key: 'delivery',  label: 'Delivery' },
  { key: 'shortterm', label: 'Short-term' },
  { key: 'futures',   label: 'Futures' },
  { key: 'options',   label: 'Options' },
]

export function formatINR(value) {
  if (value === null || value === undefined || isNaN(value)) return '—'
  const abs = Math.abs(value)
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs)
  return value < 0 ? `-${formatted}` : formatted
}

export function formatINRCompact(value) {
  if (value === null || value === undefined || isNaN(value)) return '—'
  const abs = Math.abs(value)
  let display
  if (abs >= 1_00_00_000) {
    display = `₹${(abs / 1_00_00_000).toFixed(2)} Cr`
  } else if (abs >= 1_00_000) {
    display = `₹${(abs / 1_00_000).toFixed(2)} L`
  } else {
    display = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(abs)
  }
  return value < 0 ? `-${display}` : display
}
