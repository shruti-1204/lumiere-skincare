import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">Lumière</div>
      <ul className="nav-links">
        <li><a href="#">Shop</a></li>
        <li><a href="#">Rituals</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Journal</a></li>
      </ul>
      <button className="nav-cta">Shop Now</button>
    </nav>
  )
}