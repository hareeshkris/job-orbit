import "./SavedJobs.scss";
import { useAuthStore } from "../../auth/store/authStore";
import { useSavedJobs } from "../hooks/useSavedJobs";
import { useJobs } from "../../../hooks/useJobs";
import JobCard from "../../jobs/components/JobCard";
import JobsListLoading from "../../jobs/components/JobsListLoading";
import SavedJobsEmpty from "../components/SavedJobsEmpty";
import SavedJobsError from "../components/SavedJobsError";

const SavedJobs = () => {
  const userId = useAuthStore((state) => state.user?.id);
  const { data, isLoading, isError, refetch } = useSavedJobs(userId ?? "");
  const {
    data: jobs,
    isLoading: isJobLoading,
    isError: jobError,
    refetch: refetchJobs,
  } = useJobs();

  const savedJobs = jobs?.filter((job) => data?.includes(job.id));

  return (
    <div className="saved-jobs-page">
      <div className="saved-jobs-header">
        <div>
          <h1>Saved Jobs</h1>
          {savedJobs && savedJobs?.length !== 0 && (
            <p>{savedJobs?.length} jobs saved</p>
          )}
        </div>
      </div>

      <div className="saved-jobs-list">
        {isJobLoading || isLoading ? (
          <JobsListLoading />
        ) : isError || jobError ? (
          <SavedJobsError
            onRetry={() => {
              refetch();
              refetchJobs();
            }}
          />
        ) : savedJobs?.length === 0 ? (
          <SavedJobsEmpty />
        ) : (
          savedJobs?.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
