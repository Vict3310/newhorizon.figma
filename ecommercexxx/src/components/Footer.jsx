import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import qrcode from '../img/Qr Code.png'
import appstore from '../img/appstore.png'
import playstore from '../img/playstore.png'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>EXCLUSIVE</h2>
            <h3>Subscribe</h3>
            <p>Get 10% off your first order</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <div className="newsletter-input-wrapper">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                />
              </div>
            </form>
            <div className="social-links">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaLinkedinIn /></a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li><Link to="/contact">111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.
              </Link></li>
              <li><Link to="/about">exclusive@gmail.com</Link></li>
              <li><a href="#">+88015-88888-9999</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Account</h3>
            <ul>
              <li><Link to="/login">My Account</Link></li>
              <li><Link to="/signup">Login/Register</Link></li>
              <li><a href="#">Cart</a></li>
              <li><a href="#">Wishlist</a></li>
              <li><a href="#">Shop</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section app-section">
            <h3>Download App</h3>
            <p>Save $3 with App New User Only</p>
            <div className='app'>
              <img src={qrcode} alt="qrcode" />
              <div className='col'>
                <img src={appstore} alt="appstore" />
                <img src={playstore} alt="playstore" />
              </div>
            </div>
          </div>
        </div>

        <div className="copyright">
          <p>&copy; 2024 Exclusive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
