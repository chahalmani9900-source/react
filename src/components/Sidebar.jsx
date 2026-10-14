import React from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import "./Sidebar.css";

const navItems = [
  { key: "dashboard", icon: "📊", label: "Dashboard" },
  { key: "calories", icon: "🔥", label: "Calorie Tracker" },
  { key: "workout", icon: "💪", label: "Workout Tracker" },
  { key: "bmi", icon: "⚖️", label: "BMI Calculator" },
  { key: "diet", icon: "🥗", label: "Diet Planner" },
];

const extraItems = [
  { key: "gyms", icon: "🏋️", label: "Gyms & Training" },
  { key: "supplements", icon: "💊", label: "Supplements" },
  { key: "profile", icon: "👤", label: "Profile" },
];

function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  function handleNav(page) {
    onNavigate(page);
    onClose();
  }

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      <aside className={`sidebar ${isOpen ? "open" : ""}`} id="sidebar">
        <div className="sidebar-logo">
          <img src={healthHiveLogo} alt="HealthHive" />
          <span>HealthHive</span>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Main</span>
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`sidebar-link ${activePage === item.key ? "active" : ""}`}
              onClick={() => handleNav(item.key)}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}

          <span className="sidebar-section-label">More</span>
          {extraItems.map((item) => (
            <button
              key={item.key}
              className={`sidebar-link ${activePage === item.key ? "active" : ""}`}
              onClick={() => handleNav(item.key)}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", textAlign: "center" }}>
            HealthHive v1.0 — Demo
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
