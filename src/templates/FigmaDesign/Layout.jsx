import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../logo.png"; // Import your logo image
import '../../BannerButton.css'; // Import for your banner button styling

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 44px 10px 44px",
    background: "#fff",
    borderBottom: "1px solid #f3ece8",
    height: 96, // Increased height to fit larger logo!
    fontFamily: "'Inter', Arial, sans-serif",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  logoImage: {
    width: 90,         // Increased size for a bigger logo!
    height: 90,        // Increased size for a bigger logo!
    borderRadius: "50%",
    objectFit: "cover",
    marginRight: 14,
    display: "block",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 18,
  }
};

export default function Layout({ children }) {
  const location = useLocation();
  return (
    <div>
      <nav style={styles.nav}>
        {/* Left side: Logo and Previous Page */}
        <div style={styles.left}>
          <Link to="/">
            <img
              src={logo}
              alt="GetAJob Logo"
              style={styles.logoImage}
            />
          </Link>
          {location.pathname !== "/" && (
            <Link to={-1} className="banner-button">Previous Page</Link>
          )}
        </div>
        {/* Right side: Nav links */}
        <div style={styles.right}>
          <Link to="/jobs" className="banner-button">Find Jobs</Link>
          <Link to="/search" className="banner-button">Maps</Link>
          <Link to="/login" className="banner-button">Log In</Link>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
