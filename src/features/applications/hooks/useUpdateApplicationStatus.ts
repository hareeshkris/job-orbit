import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateApplicationStatus } from "../api/applicationsApi";
import type { ApplicationTypes } from "../types/applications.types";

export const useUpdateApplicationStatus = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["update-application-status", userId],
    mutationFn: ({
      applicationId,
      status,
    }: {
      applicationId: string;
      status: ApplicationTypes["status"];
    }) => updateApplicationStatus(applicationId, status),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["get-applications", userId],
      }),
  });
};
