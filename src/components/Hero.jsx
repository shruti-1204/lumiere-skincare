import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hero-tag">Science-led · Nature-sourced</p>
        <h1 className="hero-title">
          Your skin's<br />
          <em>daily ritual</em><br />
          refined.
        </h1>
        <p className="hero-desc">
          Formulated with botanicals and backed by dermatology — skincare
          that works with your skin, not against it.
        </p>
        <div className="hero-btns">
          <button className="btn-primary">Shop the Collection</button>
          <button className="btn-secondary">Our Story</button>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-visual">
          <div className="hero-visual-text">
            Pure.<br />Radiant.<br />You.
          </div>
        </div>
        <div className="hero-badge">
          <span>Clean</span>
          <span>Beauty</span>
          <span>★★★★★</span>
        </div>
      </div>
    </section>
  )
}