import React, { useState, useEffect, lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router";
import "./style.css";
import healthHiveLogo from "./assets/healthhive-logo.jpg";

import { ToastContainer } from "./components/Toast.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Signup = lazy(() => import("./pages/Signup.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Calories = lazy(() => import("./pages/Calories.jsx"));
const Workout = lazy(() => import("./pages/Workout.jsx"));
const BMI = lazy(() => import("./pages/BMI.jsx"));
const Diet = lazy(() => import("./pages/Diet.jsx"));
const Gyms = lazy(() => import("./pages/Gyms.jsx"));
const Supplements = lazy(() => import("./pages/Supplements.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));

import { useAppContext } from "./context/contextApi.jsx";
import { useToast } from "./store/useToast.js";

function App() {
  const {
    user,
    theme,
    toggleTheme,
    logout,
  } = useAppContext();
  const showToast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
    showToast("Logged out successfully! 👋", "info");
  }

  if (!user) {
    return (
      <>
        <Suspense fallback={<div role="status" style={{ padding: "24px", textAlign: "center" }}>Loading page...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                onGetStarted={() => navigate("/signup")}
                onLogin={() => navigate("/login")}
              />
            }
          />
          <Route
            path="/login"
            element={
              <Login
                onSwitchToSignup={() => navigate("/signup")}
                onBack={() => navigate("/")}
              />
            }
          />
          <Route
            path="/signup"
            element={
              <Signup
                onSwitchToLogin={() => navigate("/login")}
                onBack={() => navigate("/")}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
        <ToastContainer />
      </>
    );
  }

  const activePage = location.pathname.replace(/^\/+/, "") || "dashboard";

  if (activePage === "login" || activePage === "signup") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <div className="app-container">
        <header className={`app-header ${scrolled ? "scrolled" : ""}`}>
          <div className="header-container">
            <div className="header-logo-section" onClick={() => navigate("/dashboard")}>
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
                  key: "calories",
                  label: "Calories",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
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
                const isActive = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    className={`nav-btn ${isActive ? "active" : ""}`}
                    onClick={() => navigate(`/${item.key}`)}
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
          <Suspense fallback={<div role="status" style={{ padding: "24px", textAlign: "center" }}>Loading page...</div>}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard onNavigate={(page) => navigate(`/${page}`)} />} />
            <Route path="/calories" element={<Calories />} />
            <Route path="/workout" element={<Workout />} />
            <Route path="/bmi" element={<BMI />} />
            <Route path="/diet" element={<Diet />} />
            <Route path="/gyms" element={<Gyms />} />
            <Route path="/supplements" element={<Supplements />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          </Suspense>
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

      <ToastContainer />
    </>
  );
}

export default App;
