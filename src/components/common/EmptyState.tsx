import "./EmptyState.css";

type EmptyStateProps = {
  title?: string;
  message?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
};

const EmptyState = ({
  title = "No data found",
  message = "Oops.. nothing to show here yet.",
  icon,
  action,
}: EmptyStateProps) => {
  return (
    <div className="empty-state" role="status" aria-label="Empty state">
      {icon ?? (
        <svg
          className="empty-state-icon"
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
            strokeDasharray="20 12"
          />
          <circle cx="32" cy="32" r="7" fill="currentColor" />
        </svg>
      )}
      <h2 className="empty-state-title">{title}</h2>
      <p className="empty-state-message">{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
};

export default EmptyState;
