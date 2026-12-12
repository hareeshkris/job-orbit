import { supabase } from "../../../lib/supabase";
import type {
  ApplicationTypes,
  CreateApplicationTypes,
} from "../types/applications.types";

export const createApplication = async ({
  job_id,
  job_title,
  company_name,
  job_url,
  status,
}: CreateApplicationTypes): Promise<ApplicationTypes> => {
  const { data, error } = await supabase
    .from("applications")
    .insert({ job_id, job_title, company_name, job_url, status })
    .select("*")
    .single();

  if (error) {
    throw error;
  }
  return data;
};

export const getApplications = async (
  userId: string,
): Promise<ApplicationTypes[]> => {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("user_id", userId);
  if (error) {
    throw error;
  }
  return data;
};

export const updateApplicationStatus = async (
  applicationId: string,
  status: ApplicationTypes["status"],
): Promise<ApplicationTypes> => {
  const { data, error } = await supabase
    .from("applications")
    .update({ status })
    .eq("id", applicationId)
    .select("*")
    .single();

  if (error) {
    throw error;
  }
  return data;
};
