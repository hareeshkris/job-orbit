import { useQuery } from "@tanstack/react-query"
import { fetchProfile } from "../api/profileApi";

  export const useProfile = (userId:string | undefined)=>{
      return useQuery({
        queryKey: ["profile",userId],
        queryFn: () => {
          if (!userId) {
            throw new Error("User ID is required");
          }
         return fetchProfile(userId);
        },
        enabled: !!userId,
      });
  }