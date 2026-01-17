import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const cartCount = getCartCount();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/">🍔 FoodDel</Link>
        </div>

        {/* Desktop Navigation */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <Link to="/" className="navbar-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/menu" className="navbar-link" onClick={() => setIsMenuOpen(false)}>Menu</Link>
          </li>
          <li className="navbar-item">
            <a href="/about" className="navbar-link" onClick={() => setIsMenuOpen(false)}>About</a>
          </li>
          <li className="navbar-item">
            <a href="/contact" className="navbar-link" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </li>
        </ul>

        {/* Right Side Actions */}
        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <div className="cart-icon">
            <Link to="/cart" className="cart-link">
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
          <Link to="/login" className="btn-login-link">
            <button className="btn-login">Login</button>
          </Link>
          <Link to="/signup" className="btn-signup-link">
            <button className="btn-signup">Sign Up</button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={toggleMenu}>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


