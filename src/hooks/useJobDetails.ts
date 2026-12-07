import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchJobById } from "../features/jobs/api/jobsApi";
import type { Job } from "../types/job.types";

export const useJobDetails = (jobId: string | undefined) => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ["job-details", jobId],
    queryFn: () => {
      if (!jobId) {
        throw new Error("Job ID is required");
      }
      const jobs = queryClient.getQueryData<Job[]>(["jobs"]);
      const cachedJobs = jobs?.find((job) => job.id === Number(jobId));
      if (cachedJobs) return cachedJobs;
      return fetchJobById(jobId);
    },
    enabled: !!jobId,
  });
};
