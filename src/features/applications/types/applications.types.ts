export interface ApplicationTypes {
  id: string;
  user_id: string;
  job_id: number;
  job_title: string;
  company_name: string;
  job_url: string;
  status: "applied" | "interview" | "selected" | "rejected" | "withdrawn";
  applied_at: string;
  created_at: string;
}

export type CreateApplicationTypes = Omit<
  ApplicationTypes,
  "user_id" | "id" | "applied_at" | "created_at"
>;

export type PendingJobType = {
  job_id: number;
  job_title: string;
  company_name: string;
  job_url: string;
  status: "applied" | "interview" | "selected" | "rejected" | "withdrawn";
};