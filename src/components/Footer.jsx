import "./Footer.css";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiFacebook,
  FiTwitter
} from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">
          <h2>HERMOSA</h2>

          <p>
            Luxury accessories crafted with elegance and timeless beauty.
            Discover premium earrings, handbags and watches for every occasion.
          </p>

          <div className="social-icons">
            <FiInstagram />
            <FiFacebook />
            <FiTwitter />
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/earrings">Earrings</Link>
          <Link to="/bags">Bags</Link>
          <Link to="/watches">Watches</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-column">
          <h3>Customer Care</h3>

          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">FAQs</a>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>

          <p><FiMail /> hermosa@gmail.com</p>

          <p><FiPhone /> +92 300 1234567</p>

          <p><FiMapPin /> Lahore, Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        &copy;2026 Hermosa. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;