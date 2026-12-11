const SavedJobsEmpty = () => {
  return (
    <div className="jobs-list-state saved-jobs-empty">
      <div className="empty-illustration" aria-hidden="true">
        <svg width="180" height="140" viewBox="0 0 180 140" fill="none">
          <rect x="24" y="18" width="132" height="96" rx="14" fill="#EEF2FF" />
          <rect
            x="36"
            y="32"
            width="108"
            height="68"
            rx="10"
            fill="white"
            stroke="#DDE3F0"
          />
          <path
            d="M62 46h20v34l-10-7-10 7V46z"
            fill="#C7D2FE"
            stroke="#6366F1"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="92" y="48" width="40" height="6" rx="3" fill="#CBD5E1" />
          <rect x="92" y="60" width="32" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="92" y="71" width="26" height="5" rx="2.5" fill="#E2E8F0" />
          <circle cx="140" cy="104" r="18" fill="#4F46E5" fillOpacity="0.12" />
          <path
            d="M140 97.5c2-2.5 6-1.5 6 1.5 0 2.5-4 5-6 6.5-2-1.5-6-4-6-6.5 0-3 4-4 6-1.5z"
            fill="#6366F1"
            opacity="0.85"
          />
          <path
            d="M20 112C28 104 34 104 42 112"
            stroke="#C7D2FE"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M150 24C154 20 158 20 162 24"
            stroke="#C7D2FE"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="40" r="3" fill="#C7D2FE" />
          <circle cx="164" cy="78" r="2.5" fill="#CBD5E1" />
        </svg>
      </div>
      <h3>You haven't saved any jobs yet</h3>
      <p>
        Bookmark jobs you're interested in by tapping the heart icon — they'll
        show up here so you can apply later.
      </p>
    </div>
  );
};

export default SavedJobsEmpty;
