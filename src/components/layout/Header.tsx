import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, LogIn, UserRoundPlus } from "lucide-react";
import { useAuthStore } from "../../features/auth/store/authStore";
import { signOut } from "../../features/auth/api/authApi";
import "./Header.css";

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <svg
              className="brand-icon"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="16"
                cy="16"
                r="13"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <ellipse
                cx="16"
                cy="16"
                rx="13"
                ry="5"
                stroke="currentColor"
                strokeWidth="2"
                transform="rotate(-25 16 16)"
              />
              <circle cx="16" cy="16" r="3.5" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-text">
            Job<span>Orbit</span>
          </span>
        </NavLink>

        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`header-menu ${menuOpen ? "open" : ""}`}>
          <nav className="nav-links">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
            <NavLink
              to="/jobs"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Jobs
            </NavLink>
            {user && (
              <>
                <NavLink
                  to="/saved-jobs"
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Saved Jobs
                </NavLink>
                <NavLink
                  to="/applications"
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Applications
                </NavLink>

              </>
            )}
          </nav>

          <div className="auth-actions">
            {user ? (
              <>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className="user-chip"
                >
                  <span className="user-avatar">
                    {user.email?.charAt(0).toUpperCase() ?? "U"}
                  </span>
                  <span className="user-name">
                    {user.email?.split("@")[0] ?? "User"}
                  </span>
                </NavLink>
                <button
                  className="btn btn-logout"
                  onClick={() => {
                    closeMenu();
                    handleLogout();
                  }}
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className="btn btn-ghost"
                >
                  <LogIn size={15} />
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={closeMenu}
                  className="btn btn-primary"
                >
                  <UserRoundPlus size={15} />
                  Signup
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
