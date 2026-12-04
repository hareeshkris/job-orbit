import { Link } from "react-router-dom";
import SignupForm from "../components/SignupForm";
import "./Signup.scss";

const Signup = () => {
  return (
    <div className="signup-page">
      <div className="signup-card">
        <section className="signup-intro">
          <div className="signup-brand">
            <span className="signup-brand-mark">◈</span>
            JobOrbit
          </div>

          <h1>Your next opportunity starts here</h1>
          <p>Create an account and discover jobs that match your skills and goals.</p>

          <ul className="signup-highlights">
            <li>Browse thousands of curated openings</li>
            <li>Save roles you want to come back to</li>
            <li>Get updates on fresh opportunities</li>
          </ul>

          <div className="signup-illustration" aria-hidden="true">
            <svg width="280" height="180" viewBox="0 0 280 180" fill="none">
              <rect x="28" y="20" width="224" height="140" rx="16" fill="#E0E7FF" />
              <rect x="48" y="38" width="184" height="106" rx="12" fill="white" stroke="#C7D2FE" />
              <rect x="66" y="56" width="44" height="44" rx="10" fill="#EEF2FF" />
              <path d="M78 78L83 73L88 78L93 68" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="124" y="58" width="82" height="7" rx="3.5" fill="#CBD5E1" />
              <rect x="124" y="74" width="62" height="6" rx="3" fill="#E2E8F0" />
              <rect x="66" y="112" width="92" height="6" rx="3" fill="#E2E8F0" />
              <rect x="66" y="126" width="56" height="6" rx="3" fill="#E2E8F0" />
              <circle cx="228" cy="120" r="24" fill="#4F46E5" fillOpacity="0.12" />
              <circle cx="228" cy="120" r="15" fill="white" stroke="#6366F1" strokeWidth="2" />
              <circle cx="225" cy="117" r="5.5" stroke="#6366F1" strokeWidth="2" />
              <path d="M230 122L235 127" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
              <circle cx="20" cy="56" r="4" fill="#C7D2FE" />
              <path d="M242 30C247 25 252 25 257 30" stroke="#C7D2FE" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </section>

        <section className="signup-panel">
          <h2>Create your account</h2>
          <p className="signup-subtitle">
            Already have an account?{" "}
            <Link to="/login" className="signup-login-link">
              Log in
            </Link>
          </p>

          <SignupForm />

          <p className="signup-terms">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Signup;
