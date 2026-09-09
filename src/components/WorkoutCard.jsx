import React from "react";
import "./WorkoutCard.css";

function WorkoutCard({ workout, onDelete, onEdit }) {
  return (
    <div className="workout-card">
      <div className="workout-card-header">
        <div>
          <div className="workout-card-name">{workout.exerciseName}</div>
          <div className="workout-card-muscle">{workout.muscleGroup}</div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {onEdit && (
            <button className="btn-icon" onClick={() => onEdit(workout)} title="Edit">
              ✏️
            </button>
          )}
          {onDelete && (
            <button className="btn-icon" onClick={() => onDelete(workout.id)} title="Delete">
              🗑️
            </button>
          )}
        </div>
      </div>
      <div className="workout-card-stats">
        <div className="workout-stat">
          <div className="workout-stat-value">{workout.sets}</div>
          <div className="workout-stat-label">Sets</div>
        </div>
        <div className="workout-stat">
          <div className="workout-stat-value">{workout.reps}</div>
          <div className="workout-stat-label">{workout.isDuration ? "Min" : "Reps"}</div>
        </div>
        {workout.weight > 0 && (
          <div className="workout-stat">
            <div className="workout-stat-value">{workout.weight}</div>
            <div className="workout-stat-label">Kg</div>
          </div>
        )}
        <div className="workout-stat">
          <div className="workout-stat-value">{workout.caloriesBurned}</div>
          <div className="workout-stat-label">Cal Burned</div>
        </div>
      </div>
    </div>
  );
}

export default WorkoutCard;
