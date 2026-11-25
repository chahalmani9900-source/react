import React, { useState } from "react";
import { useAppContext } from "../context/contextApi.jsx";
import { validateNumberRange } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { calculateBMI, getBMICategory, getBMIScale } from "../utils/bmi.js";
import "./BMI.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function BMI() {
  const { user } = useAppContext();
  const showToast = useToast();
  const [height, setHeight] = useState(user?.height || "");
  const [weight, setWeight] = useState(user?.weight || "");
  const [bmiValue, setBmiValue] = useState(null);
  const [category, setCategory] = useState(null);

  function handleCalculate(e) {
    e.preventDefault();

    const heightError = validateNumberRange(height, "Height", 50, 250);
    if (heightError) {
      showToast(heightError, "error");
      return;
    }
    const weightError = validateNumberRange(weight, "Weight", 20, 300);
    if (weightError) {
      showToast(weightError, "error");
      return;
    }

    const bmi = calculateBMI(Number(weight), Number(height));
    const cat = getBMICategory(bmi);

    setBmiValue(bmi);
    setCategory(cat);
    showToast("BMI calculated! ⚖️", "success");
  }

  const scale = getBMIScale();

  function getIndicatorPosition(bmi) {
    if (bmi <= 0) return 0;
    const clampedBmi = Math.min(Math.max(bmi, 10), 45);
    return ((clampedBmi - 10) / (45 - 10)) * 100;
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>⚖️ BMI Calculator</h1>
        <p>Calculate your Body Mass Index and understand your weight category</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div className="card">
          <h3 style={{ marginBottom: "20px" }}>Enter Your Details</h3>
          <form onSubmit={handleCalculate} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="form-group">
              <label htmlFor="bmi-height">Height (cm)</label>
              <input
                id="bmi-height"
                name="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g., 175"
                min="50"
                max="250"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="bmi-weight">Weight (kg)</label>
              <input
                id="bmi-weight"
                name="weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g., 70"
                min="20"
                max="300"
                required
              />
            </div>
            <button className="btn btn-primary btn-full" type="submit">
              Calculate BMI
            </button>
          </form>

          <div style={{ marginTop: "20px", padding: "16px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            <strong>Formula:</strong> BMI = weight (kg) ÷ height (m)²
            <br />
            <strong>Example:</strong> 70 kg ÷ (1.75 m)² = 22.9
          </div>
        </div>

        <div className="card">
          {bmiValue !== null ? (
            <div className="bmi-result">
              <div className="bmi-value" style={{ color: category?.color }}>
                {bmiValue}
              </div>
              <div className="bmi-category" style={{ color: category?.color }}>
                {category?.label}
              </div>
              <p className="bmi-description">{category?.description}</p>

              <div style={{ marginTop: "32px", position: "relative" }}>
                <div className="bmi-scale">
                  {scale.map((segment, i) => (
                    <div
                      key={i}
                      className="bmi-scale-segment"
                      style={{ background: segment.color }}
                    />
                  ))}
                </div>
                <div style={{
                  position: "absolute",
                  top: "-6px",
                  left: `${getIndicatorPosition(bmiValue)}%`,
                  width: "4px",
                  height: "24px",
                  background: "white",
                  borderRadius: "2px",
                  transform: "translateX(-50%)",
                  boxShadow: "0 0 8px rgba(255,255,255,0.5)",
                  transition: "left 0.5s ease",
                }} />
                <div className="bmi-scale-labels" style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem" }}>
                  {scale.map((segment, i) => (
                    <span key={i} style={{ flex: 1, textAlign: "center" }}>
                      {segment.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">⚖️</div>
              <p>Enter your height and weight to calculate your BMI</p>
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: "24px" }}>
        <h3 style={{ marginBottom: "16px" }}>BMI Categories (WHO)</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          {scale.map((s, i) => (
            <div key={i} style={{ padding: "16px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", borderLeft: `4px solid ${s.color}` }}>
              <div style={{ fontWeight: "700", marginBottom: "4px" }}>{s.label}</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                BMI: {s.min} – {s.max === 50 ? "30+" : s.max}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BMI;
