import "./FullPageLoader.css";

const FullPageLoader = () => {
  return (
    <div className="full-page-loader" role="status" aria-label="Loading">
      <svg
        className="loader-orbit"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="26"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="122 41"
        />
        <circle cx="32" cy="32" r="7" fill="currentColor" />
      </svg>
      <p className="loader-text">Loading your account...</p>
    </div>
  );
};

export default FullPageLoader;
