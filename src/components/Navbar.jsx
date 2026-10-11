import React from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import "./Navbar.css";

const pageTitles = {
  dashboard: "Dashboard",
  calories: "Calorie Tracker",
  workout: "Workout Tracker",
  bmi: "BMI Calculator",
  diet: "Diet Planner",
  gyms: "Gyms & Training",
  supplements: "Supplements",
  profile: "Profile",
};

function Navbar({ user, currentPage, onLogout, onToggleSidebar }) {
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onToggleSidebar} aria-label="Toggle menu">
          ☰
        </button>
        <h1 className="navbar-title">{pageTitles[currentPage] || "HealthHive"}</h1>
      </div>
      <div className="navbar-right">
        <div className="navbar-user">
          <div className="navbar-avatar">{initial}</div>
          <span className="navbar-username">{user?.name || "User"}</span>
        </div>
        <button className="btn btn-sm btn-danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
