import React from "react";
import { Link } from "react-router-dom"; // Needed for navigation
import '../../Button.css';

function LandingPage() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f5f5"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "2rem" }}>Welcome to GetAJob!</h1>
      <p style={{ fontSize: "1.2rem", maxWidth: 600, textAlign: "center", marginBottom: "2rem" }}>
        Discover the simplest way to find and apply for positions you love. Streamline your job search and take control of your career journey.
      </p>
      {/* Button centered on the landing page */}
      <Link to="/signup">
        <button className="button">
          Get Started
        </button>
      </Link>
    </div>
  );
}

export default LandingPage;