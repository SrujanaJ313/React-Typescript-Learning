import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* NH.gov Branding */}
        <div className="footer-brand">
          <h2 className="footer-brand-title">NH.gov</h2>
        </div>

        {/* NH.gov Links Section */}
        <div className="footer-section">
          <h3 className="footer-heading">NH.gov</h3>
          <ul className="footer-links">
            <li>
              <a href="#" className="footer-link">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Accessibility Policy
              </a>
            </li>
          </ul>
        </div>

        {/* NH Government Careers Section */}
        <div className="footer-section">
          <h3 className="footer-heading">NH Government Careers</h3>
          <ul className="footer-links">
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
          </ul>
        </div>

        {/* Topic Section */}
        <div className="footer-section">
          <h3 className="footer-heading">Topic</h3>
          <ul className="footer-links">
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
            <li>
              <a href="#" className="footer-link">
                Page
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright">
        <p className="footer-copyright-text">
          © 2025 State of New Hampshire • All rights reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
