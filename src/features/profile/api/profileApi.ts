import { supabase } from "../../../lib/supabase";
import type { Profile } from "../../../types/profile.types";

export const fetchProfile = async (userId: string ): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  return data;
};

export const updateProfile = async (
  userId: string,
  updates: Partial<Profile>,
): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("user_id", userId)
    .select()
    .maybeSingle();
  if (error) throw error;

  return data;
};
