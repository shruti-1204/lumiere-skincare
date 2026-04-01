import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">Lumière</div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>Serums</li>
              <li>Moisturizers</li>
              <li>SPF</li>
              <li>Bundles</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Learn</h4>
            <ul>
              <li>Our Ingredients</li>
              <li>Skin Types</li>
              <li>Journal</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Sustainability</li>
              <li>Press</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Lumière Skincare. All rights reserved.</span>
        <span>Made with care in India</span>
      </div>
    </footer>
  )
}