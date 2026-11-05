import React, { useState, useEffect } from "react";
import "./style.css";
import healthHiveLogo from "./assets/healthhive-logo.jpg";

import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import { ToastContainer } from "./components/Toast.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Calories from "./pages/Calories.jsx";
import Workout from "./pages/Workout.jsx";
import BMI from "./pages/BMI.jsx";
import Diet from "./pages/Diet.jsx";
import Gyms from "./pages/Gyms.jsx";
import Supplements from "./pages/Supplements.jsx";
import Profile from "./pages/Profile.jsx";

import { getUser, saveUser, logout as logoutUser } from "./utils/storage.js";

function App() {
  const [authScreen, setAuthScreen] = useState("home");
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("healthhive-theme") || "dark";
  });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const savedUser = getUser();
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("healthhive-theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  function showToast(message, type = "success") {
    const newToast = { id: Date.now(), message, type };
    setToasts((prev) => [...prev, newToast]);
  }

  function removeToast(id) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  function handleLogin(userData) {
    setUser(userData);
    saveUser(userData);
    setActivePage("dashboard");
  }

  function handleSignup(userData) {
    setUser(userData);
    saveUser(userData);
    setActivePage("dashboard");
  }

  function handleLogout() {
    logoutUser();
    setUser(null);
    setAuthScreen("home");
    setActivePage("dashboard");
    showToast("Logged out successfully! 👋", "info");
  }

  function handleUpdateUser(updatedUser) {
    setUser(updatedUser);
  }

  if (!user) {
    return (
      <>
        {authScreen === "home" && (
          <Home
            onGetStarted={() => setAuthScreen("signup")}
            onLogin={() => setAuthScreen("login")}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        )}
        {authScreen === "login" && (
          <Login
            onLogin={handleLogin}
            onSwitchToSignup={() => setAuthScreen("signup")}
            onBack={() => setAuthScreen("home")}
            showToast={showToast}
          />
        )}
        {authScreen === "signup" && (
          <Signup
            onSignup={handleSignup}
            onSwitchToLogin={() => setAuthScreen("login")}
            onBack={() => setAuthScreen("home")}
            showToast={showToast}
          />
        )}
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </>
    );
  }

  return (
    <>
      <div className="app-container">
        <header className={`app-header ${scrolled ? "scrolled" : ""}`}>
          <div className="header-container">
            <div className="header-logo-section" onClick={() => setActivePage("dashboard")}>
              <img src={healthHiveLogo} alt="HealthHive Logo" className="header-logo-img" />
              <span className="header-logo-text">HealthHive</span>
            </div>

            <nav className="header-nav">
              {[
                {
                  key: "dashboard",
                  label: "Home",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  ),
                },
                {
                  key: "bmi",
                  label: "Calculator",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="16" height="20" x="4" y="2" rx="2"/>
                      <line x1="8" x2="16" y1="6" y2="6"/>
                      <line x1="16" x2="16" y1="14"/>
                      <line x1="16" x2="16" y1="18"/>
                      <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>
                    </svg>
                  ),
                },
                {
                  key: "diet",
                  label: "Diet",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                      <line x1="6" x2="6" y1="2" y2="4"/>
                      <line x1="10" x2="10" y1="2" y2="4"/>
                      <line x1="14" x2="14" y1="2" y2="4"/>
                    </svg>
                  ),
                },
                {
                  key: "gyms",
                  label: "Gyms",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6.5 6.5 11 11"/>
                      <path d="m21 21-1-1"/>
                      <path d="m3 3 1 1"/>
                      <path d="m18 22 4-4"/>
                      <path d="m2 6 4-4"/>
                      <path d="m3 10 7-7"/>
                      <path d="m14 21 7-7"/>
                    </svg>
                  ),
                },
                {
                  key: "workout",
                  label: "Workouts",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
                    </svg>
                  ),
                },
                {
                  key: "supplements",
                  label: "Supplements",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
                      <path d="m8.5 8.5 7 7"/>
                    </svg>
                  ),
                },
                {
                  key: "profile",
                  label: "Profile",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  ),
                },
              ].map((item) => {
                const isActive = (item.key === "bmi" && (activePage === "bmi" || activePage === "calories")) || activePage === item.key;
                return (
                  <button
                    key={item.key}
                    className={`nav-btn ${isActive ? "active" : ""}`}
                    onClick={() => setActivePage(item.key)}
                  >
                    <span className="nav-btn-icon">{item.icon}</span>
                    <span className="nav-btn-label">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="header-right-section">
              <div className="theme-toggle-segmented" role="group" aria-label="Theme selector">
                <button
                  type="button"
                  className={`theme-segment-btn ${theme === "light" ? "active" : ""}`}
                  onClick={() => theme !== "light" && toggleTheme()}
                  title="Switch to Day mode"
                  aria-pressed={theme === "light"}
                >
                  <span className="theme-segment-icon">☀️</span>
                  <span className="theme-segment-label">Day</span>
                </button>
                <button
                  type="button"
                  className={`theme-segment-btn ${theme === "dark" ? "active" : ""}`}
                  onClick={() => theme !== "dark" && toggleTheme()}
                  title="Switch to Night mode"
                  aria-pressed={theme === "dark"}
                >
                  <span className="theme-segment-icon">🌙</span>
                  <span className="theme-segment-label">Night</span>
                </button>
              </div>

              <button 
                className="btn-logout-pill" 
                onClick={handleLogout} 
                title="Logout from HealthHive"
                aria-label="Logout"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" x2="9" y1="12" y2="12"/>
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        <main className="main-content-fluid">
          {activePage === "dashboard" && (
            <Dashboard user={user} onNavigate={setActivePage} showToast={showToast} />
          )}
          {activePage === "calories" && (
            <Calories user={user} showToast={showToast} />
          )}
          {activePage === "workout" && (
            <Workout showToast={showToast} />
          )}
          {activePage === "bmi" && (
            <BMI user={user} showToast={showToast} />
          )}
          {activePage === "diet" && (
            <Diet user={user} />
          )}
          {activePage === "gyms" && (
            <Gyms user={user} showToast={showToast} />
          )}
          {activePage === "supplements" && (
            <Supplements user={user} showToast={showToast} />
          )}
          {activePage === "profile" && (
            <Profile user={user} onUpdateUser={handleUpdateUser} showToast={showToast} />
          )}
        </main>

        <footer style={{
          textAlign: "center",
          padding: "32px 24px 48px",
          color: "var(--text-muted)",
          fontSize: "0.82rem",
          position: "relative",
          zIndex: 1,
        }}>
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}>HealthHive v1.0 — Your Personal Wellness Hub</p>
          <p style={{ marginTop: "6px", opacity: 0.7 }}>Train Better · Eat Smart · Live Strong</p>
        </footer>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}

export default App;
