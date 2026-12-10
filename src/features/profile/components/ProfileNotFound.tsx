import { Link } from "react-router-dom";
import { UserRoundPlus } from "lucide-react";
import "./ProfileNotFound.scss";

const ProfileNotFound = () => {
  return (
    <div className="profile-not-found">
      <svg
        className="profile-not-found-art"
        viewBox="0 0 320 240"
        fill="none"
        role="img"
        aria-label="Empty profile illustration"
      >
        {/* background blob */}
        <circle cx="160" cy="120" r="100" fill="#eef2ff" />
        <circle cx="160" cy="120" r="72" fill="#e0e7ff" />

        {/* profile card */}
        <rect x="98" y="62" width="124" height="130" rx="14" fill="white" />
        <rect
          x="98"
          y="62"
          width="124"
          height="130"
          rx="14"
          stroke="#c7d2fe"
          strokeWidth="3"
        />

        {/* avatar placeholder */}
        <circle cx="160" cy="105" r="22" fill="#c7d2fe" />
        <circle cx="160" cy="99" r="8" fill="#6366f1" />
        <path
          d="M144 121c2.5-9 10-13 16-13s13.5 4 16 13"
          stroke="#6366f1"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* text placeholder lines */}
        <rect x="118" y="138" width="84" height="8" rx="4" fill="#e0e7ff" />
        <rect x="128" y="154" width="64" height="8" rx="4" fill="#eef2ff" />

        {/* question mark accent */}
        <circle cx="236" cy="70" r="24" fill="#4f46e5" />
        <text
          x="236"
          y="79"
          textAnchor="middle"
          fill="white"
          fontSize="26"
          fontWeight="700"
          fontFamily="inherit"
        >
          ?
        </text>
      </svg>

      <h1>Profile not found</h1>
      <p>
        We couldn't find your profile yet. Complete your profile to unlock job
        matches and let recruiters find you.
      </p>

      <Link to="/profile/edit" className="complete-profile-btn">
        <UserRoundPlus size={18} /> Complete Your Profile
      </Link>
    </div>
  );
};

export default ProfileNotFound;
