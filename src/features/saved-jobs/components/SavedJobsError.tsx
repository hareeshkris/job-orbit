type SavedJobsErrorProps = {
  message?: string;
  onRetry?: () => void;
};

const SavedJobsError = ({
  message = "Something went wrong while loading your saved jobs.",
  onRetry,
}: SavedJobsErrorProps) => {
  return (
    <div className="jobs-list-state saved-jobs-error" role="alert">
      <div className="state-icon error-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 7V13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      </div>
      <h3>Unable to load saved jobs</h3>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="state-action-btn" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default SavedJobsError;
