import './Testimonials.css'

const reviews = [
  {
    id: 1,
    text: '"My hyperpigmentation has faded noticeably in just 3 weeks. I\'ve never trusted a skincare brand more."',
    author: '— Priya M., Mumbai',
  },
  {
    id: 2,
    text: '"The SPF is a miracle — no white cast, no grease, and my skin looks dewy all day long."',
    author: '— Ananya R., Delhi',
  },
  {
    id: 3,
    text: '"Finally a moisturizer that doesn\'t break me out. Ceramide-rich and so lightweight."',
    author: '— Kavya S., Bengaluru',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <p className="section-label">Reviews</p>
      <h2 className="section-title">Real results, real skin</h2>

      <div className="test-grid">
        {reviews.map((r) => (
          <div className="test-card" key={r.id}>
            <div className="test-stars">★ ★ ★ ★ ★</div>
            <p className="test-text">{r.text}</p>
            <div className="test-author">{r.author}</div>
          </div>
        ))}
      </div>
    </section>
  )
}