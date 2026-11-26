import React, { useState, useEffect } from "react";
import GymCard from "../components/GymCard.jsx";
import ReviewCard from "../components/ReviewCard.jsx";
import Modal from "../components/Modal.jsx";
import { useAppContext } from "../context/contextApi.jsx";
import { validateRequiredText } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { getGyms } from "../services/gymService.js";
import { saveFeedback, getFeedback } from "../utils/storage.js";
import "./Gyms.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Gyms() {
  const { user } = useAppContext();
  const showToast = useToast();
  const [gyms, setGyms] = useState([]);
  const [selectedGym, setSelectedGym] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailTab, setDetailTab] = useState("machines");
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [userFeedback, setUserFeedback] = useState([]);

  const [gymRating, setGymRating] = useState(5);
  const [trainerRating, setTrainerRating] = useState(5);
  const [equipmentRating, setEquipmentRating] = useState(5);
  const [cleanlinessRating, setCleanlinessRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    async function loadGyms() {
      const data = await getGyms();
      setGyms(data);
    }
    loadGyms();
    setUserFeedback(getFeedback());
  }, []);

  function handleViewDetails(gym) {
    setSelectedGym(gym);
    setDetailTab("machines");
    setShowDetailModal(true);
  }

  function openReviewModal(gym) {
    setSelectedGym(gym);
    setShowReviewModal(true);
  }

  function handleSubmitReview() {
    const commentError = validateRequiredText(comment, "Comment", 3);
    if (commentError) {
      showToast(commentError, "error");
      return;
    }

    const review = {
      gymId: selectedGym.id,
      gymName: selectedGym.name,
      user: user?.name || "Anonymous",
      gymRating,
      trainerRating,
      equipmentRating,
      cleanlinessRating,
      comment: comment.trim(),
    };

    saveFeedback(review);
    setUserFeedback(getFeedback());
    setShowReviewModal(false);
    setComment("");
    showToast("Review submitted! ⭐", "success");
  }

  function StarRating({ value, onChange, label }) {
    return (
      <div className="rating-group">
        <label>{label}</label>
        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={`star ${star <= value ? "filled" : ""}`}
              onClick={() => onChange(star)}
              type="button"
            >
              {star <= value ? "⭐" : "☆"}
            </button>
          ))}
        </div>
      </div>
    );
  }

  function getGymUserReviews(gymId) {
    return userFeedback.filter((f) => f.gymId === gymId);
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Gyms &amp; Training</h1>
        <p>Explore gyms, equipment, trainers, and fitness services near you.</p>
      </div>

      <div className="info-banner-subtle">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4"/>
          <path d="M12 8h.01"/>
        </svg>
        <span>Demo gyms shown for demonstration purposes</span>
      </div>

      <div className="gym-cards-grid-v2">
        {gyms.map((gym) => (
          <div key={gym.id} className="gym-card-wrapper">
            <GymCard gym={gym} onViewDetails={handleViewDetails} />
            <button className="gym-write-review-btn" onClick={() => openReviewModal(gym)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                <path d="m15 5 4 4"/>
              </svg>
              Write Review
            </button>
            {getGymUserReviews(gym.id).length > 0 && (
              <div className="gym-user-reviews-block">
                <h4 className="gym-reviews-label">Your Reviews</h4>
                {getGymUserReviews(gym.id).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title={selectedGym?.name || "Gym Details"}
      >
        {selectedGym && (
          <div>
            <div className="tabs">
              <button className={`tab ${detailTab === "machines" ? "active" : ""}`} onClick={() => setDetailTab("machines")}>
                🔧 Machines ({selectedGym.machines.length})
              </button>
              <button className={`tab ${detailTab === "trainers" ? "active" : ""}`} onClick={() => setDetailTab("trainers")}>
                👨‍🏫 Trainers ({selectedGym.trainers.length})
              </button>
              <button className={`tab ${detailTab === "reviews" ? "active" : ""}`} onClick={() => setDetailTab("reviews")}>
                ⭐ Reviews
              </button>
              <button className={`tab ${detailTab === "membership" ? "active" : ""}`} onClick={() => setDetailTab("membership")}>
                💰 Membership
              </button>
            </div>

            {detailTab === "machines" && (
              <div className="machines-grid">
                {selectedGym.machines.map((machine) => (
                  <div key={machine.id} className="machine-item">
                    <div>
                      <span className="machine-name">{machine.name}</span>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{machine.brand}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span className="machine-qty">Qty: {machine.quantity}</span>
                      <div style={{ fontSize: "0.75rem", color: machine.condition === "Excellent" ? "var(--primary)" : "var(--text-muted)" }}>
                        {machine.condition}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "trainers" && (
              <div className="gym-details-grid">
                {selectedGym.trainers.map((trainer) => (
                  <div key={trainer.id} className="trainer-card">
                    <div className="trainer-avatar">
                      {trainer.name.charAt(0)}
                    </div>
                    <div className="trainer-name">{trainer.name}</div>
                    <div className="trainer-spec">{trainer.specialization}</div>
                    <div className="trainer-details">
                      <span>📅 {trainer.experience} years experience</span>
                      <span>📜 {trainer.certification}</span>
                      <span>⭐ Rating: {trainer.rating}/5</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "reviews" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {selectedGym.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
                {getGymUserReviews(selectedGym.id).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}

            {detailTab === "membership" && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "8px" }}>Monthly</div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--primary)" }}>₹{selectedGym.membership.monthly}</div>
                </div>
                <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", textAlign: "center", border: "1px solid var(--primary)" }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--primary)", marginBottom: "8px" }}>Quarterly ✨</div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--primary)" }}>₹{selectedGym.membership.quarterly}</div>
                </div>
                <div style={{ padding: "20px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "8px" }}>Yearly</div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--primary)" }}>₹{selectedGym.membership.yearly}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title={`Review ${selectedGym?.name || "Gym"}`}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="rating-input">
            <StarRating label="Gym Rating" value={gymRating} onChange={setGymRating} />
            <StarRating label="Trainer Rating" value={trainerRating} onChange={setTrainerRating} />
            <StarRating label="Equipment Rating" value={equipmentRating} onChange={setEquipmentRating} />
            <StarRating label="Cleanliness" value={cleanlinessRating} onChange={setCleanlinessRating} />
          </div>
          <div className="form-group">
            <label>Your Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              rows={3}
              style={{ resize: "vertical" }}
            />
          </div>
          <button className="btn btn-primary btn-full" onClick={handleSubmitReview}>
            Submit Review
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Gyms;
