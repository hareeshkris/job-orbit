import { useMutation, useQueryClient } from "@tanstack/react-query";
import { unsaveJob } from "../api/savedJobsApi";

export const useUnsaveJob = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["unsave-job", userId],
    mutationFn: (jobId: number) => unsaveJob(userId, jobId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["saved-jobs", userId] }),
  });
};
