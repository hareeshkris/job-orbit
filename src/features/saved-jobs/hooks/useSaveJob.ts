import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveJob } from "../api/savedJobsApi";

export const useSaveJob = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["saved-job", userId],
    mutationFn: (jobId: number) => saveJob(userId, jobId),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["saved-jobs", userId],
      }),
  });
};
