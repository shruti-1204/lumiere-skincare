import './Ritual.css'

const steps = [
  {
    num: '01',
    title: 'Cleanse gently',
    desc: 'Start with our low-pH gel cleanser to remove impurities without stripping the skin barrier.',
  },
  {
    num: '02',
    title: 'Apply your serum',
    desc: 'A few drops of Glow Serum — press gently into damp skin for maximum absorption.',
  },
  {
    num: '03',
    title: 'Seal with moisture',
    desc: 'Lock it all in with Dew Moisturizer. Your skin drinks it up in seconds.',
  },
  {
    num: '04',
    title: 'Protect with SPF',
    desc: 'Always finish with Velvet SPF 50 — your skin\'s best anti-aging investment.',
  },
]

export default function Ritual() {
  return (
    <section className="ritual-section">
      <div className="ritual-grid">
        <div className="ritual-left">
          <p className="section-label">The Routine</p>
          <h2 className="section-title">Your morning ritual</h2>
          <div className="ritual-steps">
            {steps.map((s) => (
              <div className="ritual-step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <div className="step-body">
                  <div className="step-title">{s.title}</div>
                  <div className="step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ritual-visual">
          <div className="ritual-visual-inner">
            Four steps.<br /><br />Luminous skin.
          </div>
        </div>
      </div>
    </section>
  )
}