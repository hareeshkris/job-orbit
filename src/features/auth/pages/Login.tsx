import { Link } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import "./Login.scss";

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-card">
        <section className="login-intro">
          <div className="login-brand">
            <span className="login-brand-mark">◈</span>
            JobOrbit
          </div>

          <h1>Welcome back to your job search</h1>
          <p>Log in to pick up where you left off and keep track of new opportunities.</p>

          <ul className="login-highlights">
            <li>Continue tracking your saved roles</li>
            <li>Get back to your personalized search</li>
            <li>Stay updated on fresh opportunities</li>
          </ul>

          <div className="login-illustration" aria-hidden="true">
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

        <section className="login-panel">
          <h2>Log in to your account</h2>
          <p className="login-subtitle">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="login-signup-link">
              Sign up
            </Link>
          </p>

          <LoginForm />
        </section>
      </div>
    </div>
  );
};

export default Login;
