import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchJobById } from "../features/jobs/api/jobsApi";
import type { Job } from "../types/job.types";

export const useJobDetails = (jobId: string | undefined) => {
  const queryClient = useQueryClient();
  const jobs = queryClient.getQueryData<Job[]>(["jobs"]);
  const jobsQueryState = queryClient.getQueryState<Job[]>(["jobs"]);
  const cachedJobs = jobs?.find((job) => job.id === Number(jobId));
  return useQuery({
    queryKey: ["job-details", jobId],
    queryFn: () => {
      if (!jobId) {
        throw new Error("Job ID is required");
      }
      return fetchJobById(jobId);
    },
    enabled: !!jobId,
    initialData: cachedJobs,
    initialDataUpdatedAt: jobsQueryState?.dataUpdatedAt,
    staleTime: 5 * 60 * 1000,
  });
};
