import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <h2>EV-olution</h2>
          <p>
            Driving the future with clean, smart and sustainable electric
            vehicles.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Explore</li>
            <li>Gallery</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 New Delhi, India</p>
          <p>📧 support@evolution.com</p>
          <p>📞 +91 98765 43210</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <span>📘</span>
            <span>📷</span>
            <span>🐦</span>
            <span>💼</span>
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 EV-olution | Designed & Developed by Akshit Singh
      </p>

    </footer>
  );
};

export default Footer;