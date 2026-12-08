import React, { useState } from "react";
import { useAppContext } from "../context/contextApi.jsx";
import { validateNumberRange, validateRequiredText } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { calculateBMI, getBMICategory } from "../utils/bmi.js";
import { calculateDailyCalories, calculateMacros } from "../utils/calories.js";
import { calculateProteinNeeds } from "../utils/protein.js";
import "./Profile.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Profile() {
  const { user, updateUserData } = useAppContext();
  const showToast = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [age, setAge] = useState(user?.age || "");
  const [gender, setGender] = useState(user?.gender || "male");
  const [height, setHeight] = useState(user?.height || "");
  const [weight, setWeight] = useState(user?.weight || "");
  const [goal, setGoal] = useState(user?.goal || "general-fitness");

  const bmi = calculateBMI(user.weight, user.height);
  const bmiCategory = getBMICategory(bmi);
  const dailyCalories = calculateDailyCalories({
    weight: user.weight,
    height: user.height,
    age: user.age,
    gender: user.gender,
    goal: user.goal,
  });
  const macros = calculateMacros(dailyCalories, user.goal);
  const proteinNeeds = calculateProteinNeeds(user.weight, user.goal);

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  function handleSave() {
    const nameError = validateRequiredText(name, "Name", 3);
    if (nameError) { showToast(nameError, "error"); return; }

    const ageError = validateNumberRange(age, "Age", 10, 100);
    if (ageError) { showToast(ageError, "error"); return; }

    const heightError = validateNumberRange(height, "Height", 50, 250);
    if (heightError) { showToast(heightError, "error"); return; }

    const weightError = validateNumberRange(weight, "Weight", 20, 300);
    if (weightError) { showToast(weightError, "error"); return; }

    const updates = {
      name: name.trim(),
      age: Number(age),
      gender,
      height: Number(height),
      weight: Number(weight),
      goal,
    };

    const updatedUser = updateUserData(updates);
    if (updatedUser) {
      setIsEditing(false);
      showToast("Profile updated! ✅", "success");
    }
  }

  function handleCancel() {
    setName(user.name);
    setAge(user.age);
    setGender(user.gender);
    setHeight(user.height);
    setWeight(user.weight);
    setGoal(user.goal);
    setIsEditing(false);
  }

  const goalLabels = {
    "general-fitness": "General Fitness",
    "weight-loss": "Weight Loss",
    "muscle-gain": "Muscle Gain",
    "maintenance": "Maintenance",
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>👤 Profile</h1>
        <p>View and edit your personal information</p>
      </div>

      <div className="profile-grid">
        <div className="profile-sidebar-card">
          <div className="profile-avatar-large">{initial}</div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-email">{user.email}</div>

          <div className="profile-stats">
            <div className="profile-stat">
              <div className="profile-stat-value" style={{ color: bmiCategory.color }}>{bmi}</div>
              <div className="profile-stat-label">BMI ({bmiCategory.label})</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-value">{dailyCalories}</div>
              <div className="profile-stat-label">Daily kcal</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-value">{proteinNeeds.min}-{proteinNeeds.max}g</div>
              <div className="profile-stat-label">Protein/day</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-value">{macros.protein}g</div>
              <div className="profile-stat-label">Target Protein</div>
            </div>
          </div>

          {!isEditing && (
            <button className="btn btn-primary btn-full" style={{ marginTop: "20px" }} onClick={() => setIsEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}
        </div>

        <div className="profile-details-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3>{isEditing ? "Edit Profile" : "Profile Details"}</h3>
            {isEditing && (
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn btn-sm btn-secondary" onClick={handleCancel}>Cancel</button>
                <button className="btn btn-sm btn-primary" onClick={handleSave}>Save Changes</button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="profile-form">
              <div className="form-group">
                <label htmlFor="profile-name">Full Name</label>
                <input id="profile-name" name="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required minLength={3} />
              </div>
              <div className="form-group">
                <label htmlFor="profile-email">Email</label>
                <input id="profile-email" name="email" type="email" value={user.email} disabled style={{ opacity: 0.5 }} />
              </div>
              <div className="form-group">
                <label htmlFor="profile-age">Age</label>
                <input id="profile-age" name="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} min="10" max="100" required />
              </div>
              <div className="form-group">
                <label htmlFor="profile-gender">Gender</label>
                <select id="profile-gender" name="gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="profile-height">Height (cm)</label>
                <input id="profile-height" name="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="50" max="250" required />
              </div>
              <div className="form-group">
                <label htmlFor="profile-weight">Weight (kg)</label>
                <input id="profile-weight" name="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} min="20" max="300" required />
              </div>
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="profile-goal">Fitness Goal</label>
                <select id="profile-goal" name="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option value="general-fitness">General Fitness</option>
                  <option value="weight-loss">Weight Loss</option>
                  <option value="muscle-gain">Muscle Gain</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="profile-form">
              {[
                { label: "Full Name", value: user.name },
                { label: "Email", value: user.email },
                { label: "Age", value: `${user.age} years` },
                { label: "Gender", value: user.gender?.charAt(0).toUpperCase() + user.gender?.slice(1) },
                { label: "Height", value: `${user.height} cm` },
                { label: "Weight", value: `${user.weight} kg` },
                { label: "Fitness Goal", value: goalLabels[user.goal] || user.goal },
                { label: "Member Since", value: user.joinDate ? new Date(user.joinDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—" },
              ].map((item, i) => (
                <div key={i} style={{ padding: "14px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "4px" }}>{item.label}</div>
                  <div style={{ fontWeight: "600" }}>{item.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: "24px" }}>
        <h3 style={{ marginBottom: "16px" }}>Your Daily Macro Breakdown</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
          <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", textAlign: "center", border: "1px solid var(--border-color)" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#F59E0B", fontFamily: "var(--font-heading)" }}>{dailyCalories}</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Total Calories</div>
          </div>
          <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", textAlign: "center", border: "1px solid var(--border-color)" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#34D399", fontFamily: "var(--font-heading)" }}>{macros.protein}g</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Protein</div>
          </div>
          <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", textAlign: "center", border: "1px solid var(--border-color)" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#60A5FA", fontFamily: "var(--font-heading)" }}>{macros.carbs}g</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Carbs</div>
          </div>
          <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-md)", textAlign: "center", border: "1px solid var(--border-color)" }}>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#F472B6", fontFamily: "var(--font-heading)" }}>{macros.fat}g</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Fat</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
