import { Link, useNavigate } from "react-router-dom";
import "./EditProfilePage.scss";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  profileSchema,
  type ProfileFormData,
  type ProfileFormInput,
} from "../schemas/profileSchema";
import { useAuthStore } from "../../auth/store/authStore";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { useProfile } from "../hooks/useProfile";
import { useEffect, useState } from "react";
import FullPageLoader from "../../../components/common/FullPageLoader";

const EditProfilePage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormInput, unknown, ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });
  const user = useAuthStore((state) => state.user);
  const { mutateAsync, isPending } = useUpdateProfile(user?.id ?? "");
  const [submitError, setSubmitError] = useState<string>("");
  const navigate = useNavigate();

  const { data: profile, isLoading } = useProfile(user?.id);

  const onSubmit = async (data: ProfileFormData) => {
    if (!user?.id) return;
    setSubmitError("");
    try {
      await mutateAsync(data);
      navigate("/profile");
    } catch (error) {
      console.error("Profile update failed:", error);
      setSubmitError("Failed to update profile");
    }
  };

  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name ?? "",
        phone: profile.phone ?? "",
        location: profile.location ?? "",
        professional_title: profile.professional_title ?? "",
        bio: profile.bio ?? "",
        experience_years: profile.experience_years ?? null,
        linkedin_url: profile.linkedin_url ?? "",
        portfolio_url: profile.portfolio_url ?? "",
        resume_url: profile.resume_url ?? "",
        github_url: profile.github_url ?? "",
        skills: profile.skills.join(", "),
      });
    }
  }, [profile, reset]);
  if (isLoading) return <FullPageLoader />;
  return (
    <div className="edit-profile-page">
      <div className="edit-profile-header">
        <h1>Edit Profile</h1>
        <p>Update your personal and professional information</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="edit-profile-form">
        <section className="form-card">
          <h2>Personal Information</h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="full_name">Full name</label>
              <input
                id="full_name"
                placeholder="John Doe"
                {...register("full_name")}
              />
              {errors.full_name && <small>{errors.full_name.message}</small>}
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                placeholder="+91 00000 00000"
                {...register("phone")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                placeholder="City, Country"
                {...register("location")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="professional_title">Professional title</label>
              <input
                id="professional_title"
                placeholder="e.g. Frontend Developer"
                {...register("professional_title")}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              rows={4}
              placeholder="Tell us about yourself..."
              {...register("bio")}
            />
          </div>
        </section>

        <section className="form-card">
          <h2>Skills & Experience</h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="skills">Skills (comma separated)</label>
              <input
                id="skills"
                placeholder="React, TypeScript..."
                {...register("skills")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="experience_years">Years of experience</label>
              <input
                id="experience_years"
                type="number"
                {...register("experience_years", {
                  setValueAs: (value) => (value === "" ? null : Number(value)),
                })}
              />
            </div>
          </div>
        </section>

        <section className="form-card">
          <h2>Links</h2>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="portfolio_url">Portfolio URL</label>
              <input
                id="portfolio_url"
                placeholder="https://yourportfolio.com"
                {...register("portfolio_url")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="linkedin_url">LinkedIn URL</label>
              <input
                id="linkedin_url"
                placeholder="https://linkedin.com/in/username"
                {...register("linkedin_url")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="github_url">GitHub URL</label>
              <input
                id="github_url"
                placeholder="https://github.com/username"
                {...register("github_url")}
              />
            </div>
            <div className="form-field">
              <label htmlFor="resume_url">Resume URL</label>
              <input
                id="resume_url"
                placeholder="https://drive.google.com/..."
                {...register("resume_url")}
              />
            </div>
          </div>
        </section>
        {submitError && <small>{submitError}</small>}
        <div className="form-actions">
          <Link to="/profile" className="cancel-btn">
            Cancel
          </Link>
          <button disabled={isPending} type="submit" className="save-btn">
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfilePage;
