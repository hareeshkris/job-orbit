import {z} from "zod";

const optionalString = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().min(3, "Must be at least 3 characters").optional(),
);

const optionalUrl = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().url("Please enter a valid URL").optional(),
);

export const profileSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters"),
  phone: optionalString,
  location: optionalString,
  professional_title: z.string().trim().min(3,'...').optional(),
  bio: optionalString,
  skills: z.string().transform((value) =>
    value
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean),
  ),
  experience_years: z
    .number()
    .int("Experience must be a whole number")
    .min(0, "Experience cannot be negative")
    .max(60, "Experience cannot be more than 60 years")
    .nullable()
    .optional(),
  portfolio_url: optionalUrl,
  linkedin_url: optionalUrl,
  github_url: optionalUrl,
  resume_url: optionalUrl,
});

export type ProfileFormInput = z.input<typeof profileSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
