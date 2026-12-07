import api from "../../../lib/axios";
import type { Job, JobApiResponse } from "../../../types/job.types";

export const fetchJobs = async (): Promise<Job[]> => {
  const response = await api.get<JobApiResponse>("/remote-jobs");
  return response.data.jobs;
};

export const fetchJobById = async (jobId: string): Promise<Job | null> => {
  const id = Number(jobId);
  const response = await api.get<JobApiResponse>("/remote-jobs");
  const jobs = response.data.jobs;
  const matchedJob = jobs.find((job) => job.id === id);

  return matchedJob ?? null;
};
