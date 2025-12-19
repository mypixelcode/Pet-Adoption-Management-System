import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaPaw, FaUser, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <FaPaw className="brand-icon" />
            <span>PetAdopt</span>
          </Link>

          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <div className={`navbar-menu ${isMobileMenuOpen ? "active" : ""}`}>
            <Link
              to="/"
              className="nav-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Browse Pets
            </Link>

            {user ? (
              <>
                {isAdmin() ? (
                  <>
                    <Link
                      to="/admin/dashboard"
                      className="nav-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/admin/pets"
                      className="nav-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Manage Pets
                    </Link>
                    <Link
                      to="/admin/applications"
                      className="nav-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Applications
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/my-applications"
                      className="nav-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My Applications
                    </Link>
                  </>
                )}

                <div className="nav-user">
                  <FaUser className="user-icon" />
                  <span>{user.name}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-outline btn-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="btn btn-primary btn-sm">Sign Up</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
