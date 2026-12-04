import { Link } from "react-router-dom";
import "./Home.scss";

const Home = () => {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <span className="hero-badge">✦ 12,000+ jobs updated weekly</span>
          <h1>
            Find your dream job, <span className="accent">orbit</span> your
            career to new heights
          </h1>
          <p>
            JobOrbit connects talented professionals with top employers across
            tech, design, marketing and more — all in one place.
          </p>
          <div className="hero-actions">
            <Link className="btn-hero primary" to="/jobs">
              Browse Jobs
            </Link>
            <a className="btn-hero ghost" href="#">
              Post a Job
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <strong>12k+</strong>
              <span>Open roles</span>
            </div>
            <div>
              <strong>3.5k</strong>
              <span>Companies</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Match rate</span>
            </div>
          </div>
        </div>

        {/* Vector hero illustration */}
        <svg
          className="hero-art"
          viewBox="0 0 480 400"
          fill="none"
          role="img"
          aria-label="Illustration of a person browsing job opportunities"
        >
          <circle cx="240" cy="200" r="180" fill="#eef2ff" />
          <circle cx="240" cy="200" r="130" fill="#e0e7ff" />
          <ellipse
            cx="240"
            cy="200"
            rx="190"
            ry="70"
            stroke="#a5b4fc"
            strokeWidth="3"
            strokeDasharray="10 8"
            transform="rotate(-18 240 200)"
          />
          {/* planet */}
          <circle cx="390" cy="90" r="26" fill="#818cf8" />
          <ellipse
            cx="390"
            cy="90"
            rx="42"
            ry="12"
            stroke="#6366f1"
            strokeWidth="3"
            transform="rotate(-20 390 90)"
          />
          {/* person */}
          <circle cx="200" cy="150" r="26" fill="#fcd9b8" />
          <path
            d="M180 130 q20 -24 44 -6 q6 -26 -24 -28 q-26 2 -20 34z"
            fill="#312e81"
          />
          <rect x="170" y="180" width="62" height="80" rx="22" fill="#4f46e5" />
          <rect x="150" y="190" width="26" height="52" rx="12" fill="#4f46e5" />
          <rect x="228" y="190" width="26" height="52" rx="12" fill="#4f46e5" />
          {/* laptop / desk */}
          <rect x="120" y="262" width="180" height="14" rx="7" fill="#312e81" />
          <rect x="188" y="228" width="76" height="40" rx="6" fill="#1e293b" />
          <rect x="196" y="236" width="60" height="6" rx="3" fill="#818cf8" />
          <rect x="196" y="248" width="40" height="6" rx="3" fill="#6366f1" />
          {/* floating job cards */}
          <g transform="translate(300 250)">
            <rect
              width="120"
              height="76"
              rx="12"
              fill="#fff"
              stroke="#e0e7ff"
              strokeWidth="2"
            />
            <circle cx="26" cy="26" r="12" fill="#c7d2fe" />
            <rect x="46" y="18" width="60" height="8" rx="4" fill="#4f46e5" />
            <rect x="46" y="34" width="44" height="6" rx="3" fill="#cbd5e1" />
            <rect x="16" y="54" width="56" height="8" rx="4" fill="#e2e8f0" />
          </g>
          <g transform="translate(60 60)">
            <rect
              width="104"
              height="64"
              rx="12"
              fill="#fff"
              stroke="#e0e7ff"
              strokeWidth="2"
            />
            <circle cx="24" cy="22" r="10" fill="#fbcfe8" />
            <rect x="42" y="16" width="48" height="7" rx="3.5" fill="#ec4899" />
            <rect x="14" y="42" width="60" height="7" rx="3.5" fill="#e2e8f0" />
          </g>
          {/* sparkles */}
          <path
            d="M120 320 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"
            fill="#f59e0b"
          />
          <path
            d="M400 320 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"
            fill="#f472b6"
          />
        </svg>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why job seekers choose JobOrbit</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="#eef2ff" />
              <path
                d="M14 20l10 7 10-7M14 20v10a2 2 0 002 2h16a2 2 0 002-2V20M14 20l8.6-5.7a2 2 0 012.8 0L34 20"
                stroke="#4f46e5"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3>Smart Job Matching</h3>
            <p>
              Get personalized recommendations based on your skills, experience
              and career goals.
            </p>
          </div>

          <div className="feature-card">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="#ecfdf5" />
              <rect
                x="13"
                y="15"
                width="22"
                height="18"
                rx="3"
                stroke="#059669"
                strokeWidth="2.5"
              />
              <path d="M13 21h22" stroke="#059669" strokeWidth="2.5" />
              <path
                d="M20 15v-2a2 2 0 012-2h4a2 2 0 012 2v2"
                stroke="#059669"
                strokeWidth="2.5"
              />
              <path
                d="M20 27h8"
                stroke="#059669"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <h3>One-Click Applications</h3>
            <p>
              Apply to multiple roles with a single profile. No more repeating
              the same forms.
            </p>
          </div>

          <div className="feature-card">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="#fff7ed" />
              <path
                d="M24 14l3.5 7 7.5 1-5.5 5.5 1.5 7.5-7-4-7 4 1.5-7.5L13 22l7.5-1z"
                fill="#f59e0b"
              />
            </svg>
            <h3>Top Companies</h3>
            <p>
              Connect with thousands of verified employers, from fast-growing
              startups to global enterprises.
            </p>
          </div>

          <div className="feature-card">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="#fdf2f8" />
              <circle
                cx="20"
                cy="20"
                r="6"
                stroke="#db2777"
                strokeWidth="2.5"
              />
              <circle
                cx="31"
                cy="22"
                r="4.5"
                stroke="#db2777"
                strokeWidth="2.5"
              />
              <path
                d="M10 34c1.5-4 5.5-6 10-6s8.5 2 10 6M27 32c2.5-3 7-3 10 1"
                stroke="#db2777"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <h3>Career Community</h3>
            <p>
              Join a community of professionals sharing insights, referrals and
              interview tips.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works">
        <h2>How it works</h2>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <h3>Create your profile</h3>
            <p>Sign up and build a standout profile in minutes.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <span className="step-number">2</span>
            <h3>Discover jobs</h3>
            <p>Browse curated openings matched to your skills.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <span className="step-number">3</span>
            <h3>Get hired</h3>
            <p>Apply with one click and land interviews faster.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-card">
          <svg
            className="cta-art"
            viewBox="0 0 120 100"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="50" r="40" fill="#818cf8" opacity="0.25" />
            <rect x="34" y="38" width="52" height="34" rx="5" fill="#fff" />
            <rect x="34" y="46" width="52" height="6" fill="#c7d2fe" />
            <rect x="52" y="30" width="16" height="10" rx="3" fill="#4f46e5" />
            <path
              d="M50 62h20"
              stroke="#4f46e5"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <h2>Ready to launch your career into orbit?</h2>
            <p>Join thousands of job seekers already using JobOrbit.</p>
          </div>
          <a className="btn-hero light" href="#">
            Get Started Free
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
