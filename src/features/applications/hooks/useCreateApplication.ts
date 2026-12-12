import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createApplication } from "../api/applicationsApi";
import type { CreateApplicationTypes } from "../types/applications.types";

export const useCreateApplication = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-application", userId],
    mutationFn: (updates: CreateApplicationTypes) => createApplication(updates),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["get-applications", userId] }),
  });
};
