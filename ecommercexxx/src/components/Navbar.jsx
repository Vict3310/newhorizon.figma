import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import "./Navbar.css"
import cartIcon from '../icons/Cart1 with buy.svg';
import wishlistIcon from '../icons/Wishlist.svg';

function Navbar(props) {
  const cartCount = props.cartCount || 0;
  const { user, isAdmin, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div>
      <div
        className={"menu-overlay " + (isMenuOpen ? 'active' : '')}
        onClick={closeMenu}
      ></div>

      <nav>
        <div className='banner'>
          <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
            <span><Link to="/" className="shopnow">ShopNow</Link></span>
          </p>
        </div>

        <nav className='navbar'>
          <h2>EXCLUSIVE</h2>

          <ul className={"nav-menu " + (isMenuOpen ? 'active' : '')}>
            <li><Link to="/" className="nav-link" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/products" className="nav-link" onClick={closeMenu}>Products</Link></li>
            <li><Link to="/contact" className="nav-link" onClick={closeMenu}>Contact</Link></li>
            <li><Link to="/about" className="nav-link" onClick={closeMenu}>About</Link></li>
            {!user ? (
              <li><Link to="/signup" className="nav-link" onClick={closeMenu}>Sign Up</Link></li>
            ) : (
              <>
                {isAdmin && <li><Link to="/admin" className="nav-link" onClick={closeMenu}>Admin</Link></li>}
                <li>
                  <button onClick={() => { signOut(); closeMenu(); }} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>

          <div className="navbar-right">
            <Link to="/wishlist">
              <img src={wishlistIcon} alt="Wishlist" className="icon" />
            </Link>

            <div
              className="cart-icon-container"
              onClick={props.onCartClick}
            >
              <img src={cartIcon} alt="Cart" className="icon" />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>

            <div
              className={"hamburger " + (isMenuOpen ? 'open' : '')}
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </nav>
      </nav>
    </div>
  );
}

export default Navbar;
