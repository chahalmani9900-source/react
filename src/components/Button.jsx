import React from "react";
import "./Button.css";

function Button({ children, variant = "primary", size = "md", fullWidth = false, onClick, type = "button", disabled = false }) {
  const classes = [
    "btn",
    `btn-${variant}`,
    size === "sm" ? "btn-sm" : "",
    fullWidth ? "btn-full" : "",
  ].filter(Boolean).join(" ");

  return (
    <button
      className={classes}
      onClick={onClick}
      type={type}
      disabled={disabled}
      style={disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}}
    >
      {children}
    </button>
  );
}

export default Button;
