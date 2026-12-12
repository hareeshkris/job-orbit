import { useQuery } from "@tanstack/react-query"
import { getApplications } from "../api/applicationsApi";

export const useApplications = (userId:string) => {
  return useQuery({
    queryKey: ["get-applications", userId],
    queryFn: () => getApplications(userId),
    enabled: !!userId,
  });
};