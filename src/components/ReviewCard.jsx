import React from "react";
import "./ReviewCard.css";

function ReviewCard({ review }) {
  function renderStars(rating) {
    return "⭐".repeat(rating) + "☆".repeat(5 - rating);
  }

  return (
    <div className="review-card">
      <div className="review-card-header">
        <span className="review-card-user">{review.user}</span>
        <span className="review-card-date">
          {new Date(review.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </span>
      </div>
      <div className="review-ratings">
        <div className="review-rating-item">
          Gym: <span className="review-rating-value">{review.gymRating}/5</span>
        </div>
        <div className="review-rating-item">
          Trainer: <span className="review-rating-value">{review.trainerRating}/5</span>
        </div>
        <div className="review-rating-item">
          Equipment: <span className="review-rating-value">{review.equipmentRating}/5</span>
        </div>
        <div className="review-rating-item">
          Cleanliness: <span className="review-rating-value">{review.cleanlinessRating}/5</span>
        </div>
      </div>
      <p className="review-comment">"{review.comment}"</p>
    </div>
  );
}

export default ReviewCard;
