import React from "react";
import "./FoodCard.css";

function FoodCard({ food, quantity, onRemove, showAdd, onAdd }) {
  const multiplier = quantity || 1;

  return (
    <div className="food-card">
      <div className="food-card-info">
        <span className="food-card-name">{food.name}</span>
        <span className="food-card-serving">
          {quantity ? `${quantity}x` : ""} {food.serving}
        </span>
      </div>
      <div className="food-card-macros">
        <span className="macro-cal">{Math.round(food.calories * multiplier)} cal</span>
        <span className="macro-protein">{Math.round(food.protein * multiplier)}g P</span>
        <span className="macro-carbs">{Math.round(food.carbs * multiplier)}g C</span>
        <span className="macro-fat">{Math.round(food.fat * multiplier)}g F</span>
      </div>
      <div className="food-card-actions">
        {showAdd ? (
          <button className="btn btn-sm btn-primary" onClick={() => onAdd(food)}>
            + Add
          </button>
        ) : (
          onRemove && (
            <button className="btn btn-sm btn-danger" onClick={onRemove}>
              ✕
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default FoodCard;
