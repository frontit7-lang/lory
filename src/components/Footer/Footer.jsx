import "./Footer.css";
import { FiInstagram, FiFacebook, FiMessageCircle } from "react-icons/fi";

function Footer() {
  const whatsappNumber = 963994305204; // بدون +

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>🎩 Lory Magic Store</h2>
          <p>Professional magic tools for performers worldwide.</p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/cart">Cart</a>
          <a href="/checkout">Checkout</a>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h3>Follow Us</h3>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            <FiInstagram /> Instagram
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
          >
            <FiFacebook /> Facebook
          </a>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <FiMessageCircle /> WhatsApp
          </a>
        </div>

      </div>

      <div className="footer-bottom">
         {new Date().getFullYear()} Lory Magic Store. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;