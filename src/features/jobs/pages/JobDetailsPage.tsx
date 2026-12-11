import { useParams } from "react-router-dom";
import "./JobDetailsPage.scss";
import { useJobDetails } from "../../../hooks/useJobDetails";
import FullPageLoader from "../../../components/common/FullPageLoader";
import JobsListEmpty from "../components/JobsListEmpty";
import { Heart } from "lucide-react";
import { useAuthStore } from "../../auth/store/authStore";
import { useSaveJob } from "../../saved-jobs/hooks/useSaveJob";
import { useUnsaveJob } from "../../saved-jobs/hooks/useUnsaveJob";
import { useSavedJobs } from "../../saved-jobs/hooks/useSavedJobs";

const JobDetailsPage = () => {
  const { jobId } = useParams();
  const userId = useAuthStore((state) => state.user?.id);
  const { mutate: saveJob, isPending: isSaving } = useSaveJob(userId ?? "");
  const { mutate: unsaveJob, isPending: isUnsaving } = useUnsaveJob(
    userId ?? "",
  );
  const { data: savedJobIds } = useSavedJobs(userId ?? "");

  const { data, error, isLoading } = useJobDetails(jobId);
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
  const isSaved = savedJobIds?.includes(data.id);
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
            {userId &&
            
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="apply-btn"
            >
              Apply Now
            </a>
            }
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
              {userId &&
              
              <a
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-btn full-width"
              >
                Apply Now
              </a>
              }
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
