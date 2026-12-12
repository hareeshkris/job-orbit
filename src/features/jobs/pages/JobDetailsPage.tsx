import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./JobDetailsPage.scss";
import { useJobDetails } from "../../../hooks/useJobDetails";
import FullPageLoader from "../../../components/common/FullPageLoader";
import JobsListEmpty from "../components/JobsListEmpty";
import { Heart } from "lucide-react";
import { useAuthStore } from "../../auth/store/authStore";
import { useSaveJob } from "../../saved-jobs/hooks/useSaveJob";
import { useUnsaveJob } from "../../saved-jobs/hooks/useUnsaveJob";
import { useSavedJobs } from "../../saved-jobs/hooks/useSavedJobs";
import type { PendingJobType } from "../../applications/types/applications.types";
import type { Job } from "../../../types/job.types";
import { useCreateApplication } from "../../applications/hooks/useCreateApplication";
import { useApplications } from "../../applications/hooks/useApplications";

const JobDetailsPage = () => {
  const { jobId } = useParams();
  const userId = useAuthStore((state) => state.user?.id);
  const ref = useRef<boolean>(false);
  const { mutateAsync: createApplication, isPending } = useCreateApplication(
    userId ?? "",
  );
  const { mutate: saveJob, isPending: isSaving } = useSaveJob(userId ?? "");
  const { mutate: unsaveJob, isPending: isUnsaving } = useUnsaveJob(
    userId ?? "",
  );
  const { data: applications, isLoading: isApplicationsLoading } =
    useApplications(userId ?? "");
  const { data: savedJobIds } = useSavedJobs(userId ?? "");
  const [pendingJob, setPendingJob] = useState<PendingJobType | null>(null);
  const { data, error, isLoading } = useJobDetails(jobId);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const formatDistanceToNow = (date: string) => {
    const publishedDate = new Date(date);
    const currentDate = new Date();
    const difference = currentDate.getTime() - publishedDate.getTime();
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    return days;
  };
  const getJobType = (jobType: string) => {
    switch (jobType) {
      case "full_time":
        return "Full Time";
      case "part_time":
        return "Part Time";
      case "contract":
        return "Contract";
      case "freelance":
        return "Freelance";
      default:
        return "--";
    }
  };
  const isSaved = data ? savedJobIds?.includes(data.id) : false;
  const handleSaveJob = (jobId: number) => {
    if (!userId) {
      return;
    }
    if (isSaved) {
      unsaveJob(jobId);
    } else {
      saveJob(jobId);
    }
  };

  const isAlreadyApplied =
    applications?.some((application) => application.job_id === data?.id) ??
    false;
  const handleApply = async (data: Job) => {
    if (isAlreadyApplied || isApplicationsLoading) return;

    const newTab = window.open("about:blank", "_blank");
    if (!newTab) return;

    newTab.opener = null;
    newTab.location.href = data.url;

    const updates: PendingJobType = {
      job_id: data.id,
      job_title: data.title,
      company_name: data.company_name,
      job_url: data.url,
      status: "applied",
    };

    setPendingJob(updates);
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden" && pendingJob) {
        ref.current = true;
      }

      if (document.visibilityState === "visible" && ref.current && pendingJob) {
        ref.current = false;
        setShowConfirmation(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pendingJob]);

  const handleConfirmApplication = async () => {
    if (!pendingJob) return;
    try {
      await createApplication(pendingJob);
      setShowConfirmation(false);
      setPendingJob(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleNotYet = () => {
    setShowConfirmation(false);
    setPendingJob(null);
  };

  if (isLoading) {
    return <FullPageLoader />;
  }

  if (error) {
    console.error("Job Details Error:", error);
    return <div>{error.message}</div>;
  }

  if (!data) {
    return <JobsListEmpty />;
  }
  return (
    <div className="job-details-page">
      <div className="job-details-container">
        {/* Header card */}
        <div className="job-header-card">
          <div className="company-logo logo-blue">
            <img src={data.company_logo} alt={`${data.company_name} logo`} />
          </div>

          <div className="job-header-info">
            <h1>{data.title}</h1>
            <p className="company-name">{data.company_name}</p>

            <div className="job-meta">
              <span>📍 {data.candidate_required_location}</span>
              <span>💼 {getJobType(data.job_type)}</span>
              <span>🗂️ {data.category}</span>
              <span>💰 {data.salary}</span>
            </div>
          </div>

          <div className="job-header-action">
            {userId && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSaveJob(data.id);
                }}
                disabled={isSaving || isUnsaving}
                className="save-btn"
              >
                <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
              </button>
            )}
            {userId && (
              <button
                className="apply-btn"
                onClick={() => handleApply(data)}
                disabled={
                  isPending || isApplicationsLoading || isAlreadyApplied
                }
              >
                {isAlreadyApplied ? "Already Applied" : "Apply Now"}
              </button>
            )}
            <span className="posted-date">
              {formatDistanceToNow(data.publication_date)} days ago
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="job-details-content">
          <div className="job-main">
            {/* Description */}
            <section className="job-section">
              <h2>Job Description</h2>
              <div
                dangerouslySetInnerHTML={{
                  __html: data.description,
                }}
              />
            </section>

            {/* Skills tags */}
            <section className="job-section">
              <h2>Skills</h2>
              <div className="job-tags">
                {data.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="job-sidebar">
            <div className="sidebar-card">
              <h3>Job Overview</h3>
              <ul className="overview-list">
                <li>
                  <span className="label">Location</span>
                  <span className="value">
                    {data.candidate_required_location}
                  </span>
                </li>
                <li>
                  <span className="label">Job Type</span>
                  <span className="value">{data.job_type}</span>
                </li>
                <li>
                  <span className="label">Category</span>
                  <span className="value">{data.category}</span>
                </li>
                <li>
                  <span className="label">Salary</span>
                  <span className="value">{data.salary}</span>
                </li>
                <li>
                  <span className="label">Experience</span>
                  <span className="value">
                    {data.experience || "Not specified"}
                  </span>
                </li>
                <li>
                  <span className="label">Posted</span>
                  <span className="value">
                    {formatDistanceToNow(data.publication_date)} days ago
                  </span>
                </li>
              </ul>
              {userId && (
                <button
                  onClick={() => handleApply(data)}
                  className="apply-btn full-width"
                  disabled={
                    isPending || isApplicationsLoading || isAlreadyApplied
                  }
                >
                  {isAlreadyApplied ? "Already Applied" : "Apply Now"}
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>

      {showConfirmation && pendingJob && (
        <div className="confirmation-overlay">
          <div className="confirmation-modal">
            <div className="confirmation-icon">
              <span>❓</span>
            </div>
            <h2 className="confirmation-title">Did you apply for this job?</h2>
            <p className="confirmation-subtitle">
              Have you successfully submitted your application for this
              position?
            </p>

            <div className="confirmation-job">
              <span className="job-title">{pendingJob.job_title}</span>
              <span className="company-name">{pendingJob.company_name}</span>
            </div>

            <div className="confirmation-actions">
              <button onClick={handleNotYet} className="btn-not-yet">
                Not Yet
              </button>
              <button
                onClick={handleConfirmApplication}
                className="btn-applied"
                disabled={isPending || isApplicationsLoading}
              >
                Yes I applied
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetailsPage;
