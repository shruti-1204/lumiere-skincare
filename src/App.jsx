import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Products from './components/Products'
import Ritual from './components/Ritual'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <Products />
      <Ritual />
      <Testimonials />
      <div className="cta-band">
        <p className="section-label" style={{ color: '#c4a882' }}>Limited Time</p>
        <h2 className="section-title" style={{ color: '#faf8f5' }}>Try the Starter Kit</h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: '36px', fontSize: '15px' }}>
          Get all 3 bestsellers at 20% off — your ritual begins here.
        </p>
        <button className="btn-primary" style={{ background: '#c4a882', padding: '16px 40px', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', color: '#1a1714', fontFamily: "'DM Sans', sans-serif" }}>
          Shop the Kit — ₹4,799
        </button>
      </div>
      <Footer />
    </>
  )
}

export default App