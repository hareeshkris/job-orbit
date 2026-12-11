import { supabase } from "../../../lib/supabase";

export const saveJob = async (userId: string, jobId: number): Promise<void> => {
  const { error } = await supabase
    .from("saved_jobs")
    .insert({ user_id: userId, job_id: jobId });
  if (error) {
    throw error;
  }
};

export const unsaveJob = async (
  userId: string,
  jobId: number,
): Promise<void> => {
  const { error } = await supabase
    .from("saved_jobs")
    .delete()
    .eq("user_id", userId)
    .eq("job_id", jobId);

  if (error) {
    throw error;
  }
};

export const getSavedJobs = async (userId: string): Promise<number[]> => {
  const { data, error } = await supabase
    .from("saved_jobs")
    .select("job_id")
    .eq("user_id", userId);
  if (error) {
    throw error;
  }
  const jobId = data.map((job) => job.job_id);
  return jobId ?? [];
};
