import React, { useState } from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import { validateLogin } from "../utils/storage.js";
import "./Login.css";

function Login({ onLogin, onSwitchToSignup, onBack, showToast }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }

    const user = validateLogin(email.trim(), password);

    if (user) {
      showToast("Login successful! Welcome back 👋", "success");
      onLogin(user);
    } else {
      setError("Invalid email or password");
      showToast("Invalid email or password", "error");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img src={healthHiveLogo} alt="HealthHive" className="auth-logo" />
        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">Login to continue your fitness journey</p>

        {error && (
          <div style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: "var(--radius-sm)",
            padding: "10px 14px",
            marginBottom: "16px",
            color: "var(--accent-red)",
            fontSize: "0.85rem",
          }}>
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button className="btn btn-primary btn-full" type="submit">
            Login
          </button>
        </form>

        <div className="auth-switch">
          Don't have an account?{" "}
          <span onClick={onSwitchToSignup}>Sign Up</span>
        </div>

        <div style={{ textAlign: "center", marginTop: "12px" }}>
          <span
            style={{ color: "var(--text-muted)", cursor: "pointer", fontSize: "0.85rem" }}
            onClick={onBack}
          >
            ← Back to Home
          </span>
        </div>

        <p className="auth-note">
          ⚠️ This is a demo. Passwords are stored in LocalStorage (not secure for production).
        </p>
      </div>
    </div>
  );
}

export default Login;
