import { useQuery } from "@tanstack/react-query";
import { getSavedJobs } from "../api/savedJobsApi";

export const useSavedJobs = (userId: string) => {
  return useQuery({
    queryKey: ["saved-jobs", userId],
    queryFn: () => getSavedJobs(userId),
    enabled: !!userId,
  });
};
