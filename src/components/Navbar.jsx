import { Link } from "react-router-dom";
import "./Navbar.css"; // اختياري إلا بغينا style

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">WAJBA</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/meals">Meals</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/cart">Panier 🛒</Link></li>

      </ul>
    </nav>
  );
}

export default Navbar;
