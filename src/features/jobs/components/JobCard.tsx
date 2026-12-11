import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import type { Job } from "../../../types/job.types";
import { useAuthStore } from "../../auth/store/authStore";
import { useSaveJob } from "../../saved-jobs/hooks/useSaveJob";
import { useSavedJobs } from "../../saved-jobs/hooks/useSavedJobs";
import { useUnsaveJob } from "../../saved-jobs/hooks/useUnsaveJob";

type JobCardProps = {
  job: Job;
};

const JobCard = ({ job }: JobCardProps) => {
  const userId = useAuthStore((state) => state.user?.id);
  const { mutate: saveJob, isPending: isSaving } = useSaveJob(userId ?? "");
  const { mutate: unsaveJob, isPending: isUnsaving } = useUnsaveJob(
    userId ?? "",
  );
  const { data: savedJobIds } = useSavedJobs(userId ?? "");

  const navigate = useNavigate();
  const companyLogo = (company: string) => {
    return company.charAt(0).toUpperCase();
  };

  const publicationDate = (date: string) => {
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
  const isSaved = savedJobIds?.includes(job.id);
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
    <div onClick={() => navigate(`/jobs/${job.id}`)} className="job-card">
      <div className="company-logo">{companyLogo(job.company_name)}</div>

      <div className="job-details">
        <h3>{job?.title}</h3>
        <p className="company-name">{job?.company_name}</p>

        <div className="job-meta">
          <span>📍 {job?.candidate_required_location}</span>
          <span>💼 {getJobType(job?.job_type)}</span>
          <span>{job?.salary}</span>
        </div>
      </div>

      <div className="job-action">
        {userId && (
          <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSaveJob(job.id);
            }}
            disabled={isSaving || isUnsaving}
            className="save-btn"
          >
            <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
          </button>
        <span className="apply-btn">Apply Now</span>
        <span>{publicationDate(job.publication_date)} days ago</span>
          </>
        )}
      </div>
    </div>
  );
};

export default JobCard;
