import React from "react";
import "./Card.css";

function Card({ title, children, className = "", action }) {
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="card-header">
          <h3>{title}</h3>
          {action && action}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
