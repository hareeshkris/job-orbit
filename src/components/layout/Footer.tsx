import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg
              className="footer-brand-icon"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="16"
                cy="16"
                r="13"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <ellipse
                cx="16"
                cy="16"
                rx="13"
                ry="5"
                stroke="currentColor"
                strokeWidth="2"
                transform="rotate(-25 16 16)"
              />
              <circle cx="16" cy="16" r="3.5" fill="currentColor" />
            </svg>
            Job<span>Orbit</span>
          </div>
          <p>
            Your career universe — discover opportunities, connect with
            employers and land your dream job.
          </p>
        </div>

        <div className="footer-col">
          <h4>Portal</h4>
          <a href="#">Home</a>
          <a href="#">Browse Jobs</a>
          <a href="#">Companies</a>
        </div>

        <div className="footer-col">
          <h4>For Employers</h4>
          <a href="#">Post a Job</a>
          <a href="#">Talent Search</a>
          <a href="#">Pricing</a>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Contact Us</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JobOrbit. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
