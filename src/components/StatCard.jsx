import React from "react";
import "./StatCard.css";

function StatCard({ title, value, unit, icon, color }) {
  return (
    <div className="stat-card" style={{ "--stat-color": color || "var(--primary)" }}>
      {icon && <div className="stat-card-icon">{icon}</div>}
      <div className="stat-card-title">{title}</div>
      <div className="stat-card-value">
        {value}
        {unit && <span className="stat-card-unit">{unit}</span>}
      </div>
    </div>
  );
}

export default StatCard;
