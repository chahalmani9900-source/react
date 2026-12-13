import React, { useState } from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import { registerUser } from "../utils/storage.js";
import { useAppContext } from "../context/contextApi.jsx";
import { validateSignupForm } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import "./Signup.css";

function Signup({ onSwitchToLogin, onBack }) {
  const { login } = useAppContext();
  const showToast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("general-fitness");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const validationError = validateSignupForm({
      name,
      email,
      password,
      confirmPassword,
      age,
      height,
      weight,
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    const user = {
      name: name.trim(),
      email: email.trim(),
      password,
      age: Number(age),
      gender,
      height: Number(height),
      weight: Number(weight),
      goal,
      joinDate: new Date().toISOString(),
    };

    const success = registerUser(user);

    if (success) {
      showToast("Account created successfully! 🎉", "success");
      login(user);
    } else {
      setError("An account with this email already exists");
      showToast("Email already registered", "error");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "520px" }}>
        <img src={healthHiveLogo} alt="HealthHive" className="auth-logo" />
        <h2>Create Account</h2>
        <p className="auth-subtitle">Start your fitness journey with HealthHive</p>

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
            <label htmlFor="signup-name">Full Name <span style={{ color: "var(--accent-red)" }}>*</span></label>
            <input id="signup-name" name="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" autoComplete="name" required minLength={3} />
          </div>

          <div className="form-group">
            <label htmlFor="signup-email">Email <span style={{ color: "var(--accent-red)" }}>*</span></label>
            <input id="signup-email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" autoComplete="email" required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="signup-password">Password <span style={{ color: "var(--accent-red)" }}>*</span></label>
              <input id="signup-password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 chars" autoComplete="new-password" required minLength={6} />
            </div>
            <div className="form-group">
              <label htmlFor="signup-confirm-password">Confirm Password <span style={{ color: "var(--accent-red)" }}>*</span></label>
              <input id="signup-confirm-password" name="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat" autoComplete="new-password" required minLength={6} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="signup-age">Age</label>
              <input id="signup-age" name="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="25" min="10" max="100" required />
            </div>
            <div className="form-group">
              <label htmlFor="signup-gender">Gender</label>
              <select id="signup-gender" name="gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="signup-height">Height (cm)</label>
              <input id="signup-height" name="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175" min="50" max="250" required />
            </div>
            <div className="form-group">
              <label htmlFor="signup-weight">Weight (kg)</label>
              <input id="signup-weight" name="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" min="20" max="300" required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="signup-goal">Fitness Goal</label>
            <select id="signup-goal" name="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
              <option value="general-fitness">General Fitness</option>
              <option value="weight-loss">Weight Loss</option>
              <option value="muscle-gain">Muscle Gain</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>

          <button className="btn btn-primary btn-full" type="submit">
            Create Account
          </button>
        </form>

        <div className="auth-switch">
          Already have an account?{" "}
          <span onClick={onSwitchToLogin}>Login</span>
        </div>

        <div style={{ textAlign: "center", marginTop: "12px" }}>
          <span style={{ color: "var(--text-muted)", cursor: "pointer", fontSize: "0.85rem" }} onClick={onBack}>
            ← Back to Home
          </span>
        </div>
      </div>
    </div>
  );
}

export default Signup;
