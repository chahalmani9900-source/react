import React, { useState } from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import { registerUser } from "../utils/storage.js";
import { useAppContext } from "../context/contextApi.jsx";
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

    if (!name.trim()) { setError("Name is required"); return; }
    if (!email.trim()) { setError("Email is required"); return; }
    if (!password) { setError("Password is required"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    if (password !== confirmPassword) { setError("Passwords do not match"); return; }
    if (!age || age <= 0) { setError("Please enter a valid age"); return; }
    if (!height || height <= 0) { setError("Height must be greater than 0"); return; }
    if (!weight || weight <= 0) { setError("Weight must be greater than 0"); return; }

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
            <label>Full Name <span style={{ color: "var(--accent-red)" }}>*</span></label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label>Email <span style={{ color: "var(--accent-red)" }}>*</span></label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password <span style={{ color: "var(--accent-red)" }}>*</span></label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 chars" />
            </div>
            <div className="form-group">
              <label>Confirm Password <span style={{ color: "var(--accent-red)" }}>*</span></label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="25" min="10" max="100" />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Height (cm)</label>
              <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175" min="50" max="250" />
            </div>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" min="20" max="300" />
            </div>
          </div>

          <div className="form-group">
            <label>Fitness Goal</label>
            <select value={goal} onChange={(e) => setGoal(e.target.value)}>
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
