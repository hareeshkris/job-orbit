import { useNavigate } from "react-router-dom";
import type { Job } from "../../../types/job.types";

type JobCardProps = {
  job: Job;
};

const JobCard = ({ job }: JobCardProps) => {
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
        <button className="save-btn">♡</button>
        <span className="apply-btn">Apply Now</span>
        <span>{publicationDate(job.publication_date)} days ago</span>
      </div>
    </div>
  );
};

export default JobCard;
