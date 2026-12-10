export interface Profile {
  id: string;
  userId: string;
  full_name: string | null;
  phone: string | null;
  location: string | null;
  professional_title: string | null;
  bio: string | null;
  skills: string[];
  experience_years: number | null;
  portfolio_url: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  resume_url: string | null;
  created_at: string;
  updated_at: string;
}
