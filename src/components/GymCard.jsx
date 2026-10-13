import React from "react";
import "./GymCard.css";

const GYM_ACCENTS = [
  { gradient: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)", light: "rgba(124,58,237,0.08)" },
  { gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)", light: "rgba(245,158,11,0.08)" },
  { gradient: "linear-gradient(135deg, #059669 0%, #34D399 100%)", light: "rgba(5,150,105,0.08)" },
];

function GymCard({ gym, onViewDetails }) {
  const accent = GYM_ACCENTS[(gym.id - 1) % GYM_ACCENTS.length];
  const maxFacilities = 5;
  const visibleAmenities = gym.amenities.slice(0, maxFacilities);
  const hiddenCount = Math.max(0, gym.amenities.length - maxFacilities);

  return (
    <div className="gym-card-v2">
      <div className="gym-card-v2-accent" style={{ background: accent.gradient }}></div>

      <div className="gym-card-v2-body">
        <div className="gym-card-v2-header">
          <div className="gym-card-v2-icon" style={{ background: accent.light }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: accent.gradient.includes("7C3AED") ? "#7C3AED" : accent.gradient.includes("F59E0B") ? "#D97706" : "#059669" }}>
              <path d="m6.5 6.5 11 11"/>
              <path d="m21 21-1-1"/>
              <path d="m3 3 1 1"/>
              <path d="m18 22 4-4"/>
              <path d="m2 6 4-4"/>
              <path d="m3 10 7-7"/>
              <path d="m14 21 7-7"/>
            </svg>
          </div>
          <div className="gym-card-v2-name-block">
            <h3 className="gym-card-v2-name">{gym.name}</h3>
            <div className="gym-card-v2-rating">
              <span className="gym-rating-star">★</span>
              <span className="gym-rating-value">{gym.rating}</span>
              <span className="gym-rating-count">{gym.totalReviews} reviews</span>
            </div>
          </div>
        </div>

        <div className="gym-card-v2-info-grid">
          <div className="gym-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="gym-info-icon">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="gym-info-text">{gym.address}</span>
          </div>
          <div className="gym-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="gym-info-icon">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span className="gym-info-text">{gym.openingHours}</span>
          </div>
          <div className="gym-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="gym-info-icon">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span className="gym-info-text">{gym.phone}</span>
          </div>
          <div className="gym-info-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="gym-info-icon">
              <line x1="12" x2="12" y1="2" y2="22"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span className="gym-info-text gym-price">₹{gym.membership.monthly}/month</span>
          </div>
        </div>

        <div className="gym-card-v2-facilities">
          {visibleAmenities.map((amenity, index) => (
            <span key={index} className="facility-chip">{amenity}</span>
          ))}
          {hiddenCount > 0 && (
            <span className="facility-chip facility-chip-more">+{hiddenCount} more</span>
          )}
        </div>

        <div className="gym-card-v2-actions">
          <button className="btn btn-sm btn-primary gym-btn-view" onClick={() => onViewDetails(gym)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            View Details
          </button>
          <button className="btn btn-sm btn-secondary gym-btn-dir">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 11 22 2 13 21 11 13 3 11"/>
            </svg>
            Directions
          </button>
        </div>
      </div>
    </div>
  );
}

export default GymCard;
