import { Briefcase, FileText, MessagesSquare, Award } from "lucide-react";
import "./ApplicationsPage.scss";
import { useAuthStore } from "../../auth/store/authStore";
import { useApplications } from "../hooks/useApplications";
import FullPageLoader from "../../../components/common/FullPageLoader";
import EmptyState from "../../../components/common/EmptyState";
import { useUpdateApplicationStatus } from "../hooks/useUpdateApplicationStatus";
import type { ApplicationTypes } from "../types/applications.types";
import type { ReactNode } from "react";

const summaryIcons: Record<string, ReactNode> = {
  total: <Briefcase size={20} />,
  applied: <FileText size={20} />,
  interview: <MessagesSquare size={20} />,
  selected: <Award size={20} />,
};

const ApplicationsPage = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const { data, isError, isLoading, error } = useApplications(userId ?? "");
  const { mutateAsync: updateStatus, isPending } = useUpdateApplicationStatus(
    userId ?? "",
  );

  const totalApplied =
    data?.filter((app) => app.status === "applied").length ?? 0;
  const totalInterview =
    data?.filter((app) => app.status === "interview").length ?? 0;
  const totalSelected =
    data?.filter((app) => app.status === "selected").length ?? 0;

  const summaryCards = [
    { label: "Total", value: data?.length ?? 0, className: "total" },
    { label: "Applied", value: totalApplied, className: "applied" },
    { label: "Interview", value: totalInterview, className: "interview" },
    { label: "Selected", value: totalSelected, className: "selected" },
  ];
  const getDate = (date: string) => {
    const appliedDate = new Date(date).toLocaleDateString();
    return appliedDate;
  };

  const handleStatusChange = async ({
    applicationId,
    newStatus,
  }: {
    applicationId: string;
    newStatus: ApplicationTypes["status"];
  }) => {
    try {
      await updateStatus({ applicationId, status: newStatus });
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading) {
    return <FullPageLoader />;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }
  if (data?.length === 0) {
    return (
      <EmptyState
        title="No applications yet"
        message="Oops.. no data found. When you apply to a job, it will show up here."
      />
    );
  }

  return (
    <div className="applications-page">
      <div className="applications-header">
        <div>
          <h1>My Applications</h1>
          <p>Track the status of every job you've applied to</p>
        </div>
      </div>

      <div className="summary-cards">
        {summaryCards.map((card) => (
          <div key={card.label} className={`summary-card ${card.className}`}>
            <span className="summary-icon">{summaryIcons[card.className]}</span>
            <div className="summary-text">
              <span className="summary-value">{card.value}</span>
              <span className="summary-label">{card.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="applications-list-header">
        <h2>Applications</h2>
      </div>

      <div className="applications-list">
        {data?.map((app) => (
          <div key={app.id} className="application-card">
            <div className="application-details">
              <h3>{app.job_title}</h3>
              <p className="company-name">{app.company_name}</p>
              <div className="application-meta">
                <span>Applied on : {getDate(app.applied_at)}</span>
              </div>
            </div>
            <select
              className={`status-badge status-select ${app.status}`}
              value={app.status}
              disabled={isPending}
              onChange={(e) =>
                handleStatusChange({
                  applicationId: app.id,
                  newStatus: e.target.value as ApplicationTypes["status"],
                })
              }
              aria-label="Application status"
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
              <option value="withdrawn">Withdrawn</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationsPage;
