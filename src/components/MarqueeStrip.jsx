import './MarqueeStrip.css'

const items = [
  'Dermatologist Tested',
  '100% Clean Formulas',
  'Cruelty Free',
  'Sustainably Sourced',
  'Fragrance-Free Options',
  'Vegan Certified',
]

export default function MarqueeStrip() {
  const doubled = [...items, ...items]

  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span key={i}>
            {item}
            <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}