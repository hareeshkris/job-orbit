import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "../api/profileApi";
import type { Profile } from "../../../types/profile.types";

export const useUpdateProfile = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["profile-update", userId],
    mutationFn: (updates: Partial<Profile>) => updateProfile(userId, updates),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["profile", userId] }),
  });
};
