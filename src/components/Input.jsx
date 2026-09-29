import React from "react";
import "./Input.css";

function Input({ label, type = "text", value, onChange, placeholder, error, required = false, min, max, step }) {
  return (
    <div className="form-group">
      {label && (
        <label>
          {label} {required && <span style={{ color: "var(--accent-red)" }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
      />
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

export default Input;
