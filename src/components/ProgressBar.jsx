import React from "react";
import "./ProgressBar.css";

function ProgressBar({ value, max, color, label, showPercent = false }) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;

  return (
    <div>
      {(label || showPercent) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "0.85rem" }}>
          {label && <span style={{ color: "var(--text-secondary)" }}>{label}</span>}
          {showPercent && <span style={{ color: "var(--text-muted)" }}>{Math.round(percent)}%</span>}
        </div>
      )}
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{
            width: `${percent}%`,
            background: color ? `linear-gradient(90deg, ${color}, ${color}cc)` : undefined,
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
