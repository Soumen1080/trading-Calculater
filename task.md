# Stock Charges Calculator India - Task Checklist

## Planning
- [x] Define requirements and architecture
- [x] Create implementation plan

## Project Setup
- [ ] Initialize Vite + React project in d:\PRACTICE\trading calculater
- [ ] Install Tailwind CSS, Framer Motion, Lucide React

## Core Components
- [ ] App.jsx - root with dark/light mode provider
- [ ] Header component
- [ ] InputCard component (Buy/Sell/Qty + Segment + Broker)
- [ ] ResultCard component (Gross P&L, Net P&L, Total Charges)
- [ ] ChargesBreakdown accordion component
- [ ] PriceSlider component
- [ ] StickyBottomBar component

## Calculation Logic
- [ ] chargesCalculator.js utility (all broker/segment formulas)
  - [ ] Brokerage per broker/segment
  - [ ] STT (Equity Intraday, Delivery, F&O)
  - [ ] Exchange Transaction Charges
  - [ ] GST (18% on brokerage + exchange charges)
  - [ ] SEBI Charges
  - [ ] Stamp Duty

## Styling & UX
- [ ] Tailwind config + custom colors
- [ ] Dark/Light mode toggle
- [ ] Profit (green) / Loss (red) color logic
- [ ] Smooth animations (Framer Motion)
- [ ] Currency auto-format (₹)
- [ ] Responsive mobile-first layout

## Verification
- [ ] Test all 5 brokers × 3 segments calculations
- [ ] Test edge cases (0, negative, decimals)
- [ ] Verify dark/light mode toggle
- [ ] Verify slider interaction
- [ ] Visual review in browser
