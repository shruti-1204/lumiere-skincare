import { useState } from 'react'
import './Products.css'
import serumImg from "../assets/serum.jpg";
import creamImg from "../assets/cream.jpg";
import sunscreenImg from "../assets/sunscreen.jpg";

const products = [
  {
    id: 1,
    name: 'Glow Serum',
    sub: 'Vitamin C · Niacinamide · Hyaluronic Acid',
    price: '₹2,499',
    tag: 'Best Seller',
    img: serumImg,
  },
  {
    id: 2,
    name: 'Dew Moisturizer',
    sub: 'Ceramides · Aloe · Peptide Complex',
    price: '₹1,899',
    tag: 'New',
    img: creamImg,
  },
  {
    id: 3,
    name: 'Velvet SPF 50',
    sub: 'Broad Spectrum · Zinc Oxide · Lightweight',
    price: '₹1,599',
    tag: 'Limited',
    img: sunscreenImg,
  },
]

export default function Products() {
  const [added, setAdded] = useState({})

  const handleAdd = (id) => {
    setAdded((prev) => ({ ...prev, [id]: true }))
    setTimeout(() => setAdded((prev) => ({ ...prev, [id]: false })), 1500)
  }

  return (
    <section className="products-section">
      <p className="section-label">Bestsellers</p>
      <h2 className="section-title">Start your ritual</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            
            <div className="product-img">
              <img src={p.img} alt={p.name} />
              <div className="product-tag">{p.tag}</div>
            </div>

            <div className="product-info">
              <div className="product-name">{p.name}</div>
              <div className="product-sub">{p.sub}</div>

              <div className="product-footer">
                <div className="product-price">{p.price}</div>

                <button
                  className={`add-btn ${added[p.id] ? 'added' : ''}`}
                  onClick={() => handleAdd(p.id)}
                >
                  {added[p.id] ? '✓ Added' : 'Add to Bag'}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}