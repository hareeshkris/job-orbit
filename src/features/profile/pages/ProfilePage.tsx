import { Link } from "react-router-dom";
import {
  MapPin,
  Briefcase,
  Code2,
  Link2,
  Globe,
  FileText,
  Phone,
  CalendarDays,
  Pencil,
} from "lucide-react";
import "./ProfilePage.scss";
import { useProfile } from "../hooks/useProfile";
import FullPageLoader from "../../../components/common/FullPageLoader";
import { useAuthStore } from "../../auth/store/authStore";
import ProfileNotFound from "../components/ProfileNotFound";
import type { Profile } from "../../../types/profile.types";

const ProfilePage = () => {
  const user = useAuthStore((state) => state.user);
  const { data, error, isLoading } = useProfile(user?.id);

  if (isLoading) {
    return <FullPageLoader />;
  }
  if (error) {
    return <p>{error.message}</p>;
  }
  if (!data) {
    return <ProfileNotFound />;
  }
  return <ProfileView data={data} />;
};

const ProfileView = ({ data }: { data: Profile }) => {
  const hasSkills = data.skills && data.skills.length > 0;

  const links = [
    { label: "Portfolio", url: data.portfolio_url, icon: <Globe size={16} /> },
    { label: "LinkedIn", url: data.linkedin_url, icon: <Link2 size={16} /> },
    { label: "GitHub", url: data.github_url, icon: <Code2 size={16} /> },
    { label: "Resume", url: data.resume_url, icon: <FileText size={16} /> },
  ].filter((link) => link.url);

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {data.full_name
            ? data.full_name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
            : "?"}
        </div>
        <div className="profile-identity">
          <h1>{data.full_name || "Unnamed User"}</h1>
          {data.professional_title && (
            <p className="profile-title">{data.professional_title}</p>
          )}
          {(data.location || data.experience_years != null || data.phone) && (
            <div className="profile-meta">
              {data.location && (
                <span>
                  <MapPin size={16} /> {data.location}
                </span>
              )}
              {data.experience_years != null && (
                <span>
                  <Briefcase size={16} /> {data.experience_years} years
                  experience
                </span>
              )}
              {data.phone && (
                <span>
                  <Phone size={16} /> {data.phone}
                </span>
              )}
            </div>
          )}
        </div>
        <Link to="/profile/edit" className="edit-btn">
          <Pencil size={16} /> Edit Profile
        </Link>
      </div>

      <div className="profile-grid">
        {data.bio && (
          <section className="profile-card">
            <h2>About</h2>
            <p>{data.bio}</p>
          </section>
        )}

        {hasSkills && (
          <section className="profile-card">
            <h2>Skills</h2>
            <div className="skills-list">
              {data.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {links.length > 0 && (
          <section className="profile-card">
            <h2>Links</h2>
            <ul className="links-list">
              {links.map((link) => (
                <li key={link.label}>
                  {link.icon}
                  <a href={link.url ?? "#"} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="profile-card">
          <h2>Details</h2>
          <ul className="details-list">
            {data.full_name && (
              <li>
                <span>Full name</span>
                <strong>{data.full_name}</strong>
              </li>
            )}
            {data.location && (
              <li>
                <span>Location</span>
                <strong>{data.location}</strong>
              </li>
            )}
            {data.experience_years != null && (
              <li>
                <span>Experience</span>
                <strong>{data.experience_years} years</strong>
              </li>
            )}
            {data.created_at && (
              <li>
                <span>Member since</span>
                <strong>
                  <CalendarDays size={14} />
                  {new Date(data.created_at).toLocaleDateString()}
                </strong>
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;
