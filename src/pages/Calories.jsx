import React, { useState, useEffect } from "react";
import FoodCard from "../components/FoodCard.jsx";
import Modal from "../components/Modal.jsx";
import { useAppContext } from "../context/contextApi.jsx";
import { validateNumberRange } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { searchFoods, searchFoodsOnline } from "../services/foodService.js";
import { getFoodLog, addFoodEntry, removeFoodEntry } from "../utils/storage.js";
import { mealCategories } from "../data/foods.js";
import "./Calories.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Calories() {
  const { user } = useAppContext();
  const showToast = useToast();
  const [foodLog, setFoodLogState] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchStatus, setSearchStatus] = useState("idle");
  const [searchError, setSearchError] = useState("");
  const [selectedMeal, setSelectedMeal] = useState("Breakfast");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadFoodLog();
  }, []);

  function loadFoodLog() {
    setFoodLogState(getFoodLog());
  }

  useEffect(() => {
    // Wait 300ms after typing before searching (debouncing).
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      const query = searchQuery.trim();
      setSearchError("");

      if (query === "") {
        setSearchResults(await searchFoods(""));
        setSearchStatus("idle");
        return;
      }

      setSearchStatus("loading");

      try {
        // First search our own food list. Use the API only if nothing matches.
        const localFoods = await searchFoods(query);
        let results = localFoods;

        if (localFoods.length === 0) {
          results = await searchFoodsOnline(query, { signal: controller.signal });
        }

        setSearchResults(results);
        setSearchStatus(results.length > 0 ? "success" : "empty");
      } catch (error) {
        // An old request is cancelled when the user types a new search.
        if (error.name === "AbortError") return;

        setSearchResults([]);
        setSearchError("Online food search is temporarily unavailable. Please try again.");
        setSearchStatus("error");
      }
    }, 300);

    // Clear the timer and cancel the previous request when search text changes.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  function handleAddFood() {
    if (!selectedFood) {
      showToast("Please select a food first.", "error");
      return;
    }

    const quantityError = validateNumberRange(quantity, "Quantity", 0.5, 10);
    if (quantityError) {
      showToast(quantityError, "error");
      return;
    }

    const entry = {
      foodId: selectedFood.id,
      name: selectedFood.name,
      calories: selectedFood.calories,
      protein: selectedFood.protein,
      carbs: selectedFood.carbs,
      fat: selectedFood.fat,
      serving: selectedFood.serving,
      quantity: Number(quantity),
      meal: selectedMeal,
    };

    addFoodEntry(entry);
    loadFoodLog();
    setShowAddModal(false);
    setSelectedFood(null);
    setQuantity(1);
    showToast(`${selectedFood.name} added to ${selectedMeal}! 🍽️`, "success");
  }

  function handleRemoveFood(id) {
    removeFoodEntry(id);
    loadFoodLog();
    showToast("Food removed", "info");
  }

  function openAddModal(food) {
    setSelectedFood(food);
    setQuantity(1);
    setShowAddModal(true);
  }

  const totals = foodLog.reduce(
    (acc, entry) => {
      const q = entry.quantity || 1;
      acc.calories += entry.calories * q;
      acc.protein += entry.protein * q;
      acc.carbs += entry.carbs * q;
      acc.fat += entry.fat * q;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>🔥 Calorie Tracker</h1>
        <p>Track your daily food intake and monitor your nutrition</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{ "--stat-color": "#F59E0B" }}>
          <div className="stat-card-title">Total Calories</div>
          <div className="stat-card-value">{Math.round(totals.calories)}<span className="stat-card-unit">kcal</span></div>
        </div>
        <div className="stat-card" style={{ "--stat-color": "#34D399" }}>
          <div className="stat-card-title">Protein</div>
          <div className="stat-card-value">{Math.round(totals.protein)}<span className="stat-card-unit">g</span></div>
        </div>
        <div className="stat-card" style={{ "--stat-color": "#60A5FA" }}>
          <div className="stat-card-title">Carbs</div>
          <div className="stat-card-value">{Math.round(totals.carbs)}<span className="stat-card-unit">g</span></div>
        </div>
        <div className="stat-card" style={{ "--stat-color": "#F472B6" }}>
          <div className="stat-card-title">Fat</div>
          <div className="stat-card-value">{Math.round(totals.fat)}<span className="stat-card-unit">g</span></div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: "20px" }}>
        <div className="card-header">
          <h3>🔍 Search & Add Food</h3>
        </div>
        <div className="search-bar">
          <span className="search-bar-icon">🔍</span>
          <input
            type="text"
            placeholder="Search foods... (e.g., Paneer, Rice, Chicken)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="tabs">
          {mealCategories.map((cat) => (
            <button
              key={cat}
              className={`tab ${selectedMeal === cat ? "active" : ""}`}
              onClick={() => setSelectedMeal(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {searchStatus === "loading" && <p role="status" style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "8px 0" }}>Searching foods...</p>}
        {searchStatus === "error" && <p role="alert" style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "8px 0" }}>{searchError}</p>}
        {searchStatus === "empty" && <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "8px 0" }}>No matching foods found. Try another search.</p>}
        <div className="food-list" style={{ maxHeight: "300px", overflowY: "auto" }}>
          {searchResults.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              showAdd
              onAdd={openAddModal}
            />
          ))}
        </div>
      </div>

      {mealCategories.map((meal) => {
        const mealFoods = foodLog.filter((entry) => entry.meal === meal);
        const mealCalories = mealFoods.reduce((sum, e) => sum + e.calories * (e.quantity || 1), 0);

        return (
          <div key={meal} className="meal-section">
            <div className="meal-section-header">
              <span className="meal-section-title">
                {meal === "Breakfast" && "🌅"} {meal === "Lunch" && "☀️"} {meal === "Dinner" && "🌙"} {meal === "Snacks" && "🍿"} {meal}
              </span>
              <span className="meal-section-total">{Math.round(mealCalories)} kcal</span>
            </div>
            <div className="food-list">
              {mealFoods.length > 0 ? (
                mealFoods.map((entry) => (
                  <FoodCard
                    key={entry.id}
                    food={entry}
                    quantity={entry.quantity}
                    onRemove={() => handleRemoveFood(entry.id)}
                  />
                ))
              ) : (
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", padding: "8px 0" }}>
                  No foods added yet
                </p>
              )}
            </div>
          </div>
        );
      })}

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Food">
        {selectedFood && (
          <div>
            <h4 style={{ marginBottom: "12px" }}>{selectedFood.name}</h4>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "16px" }}>
              Per serving ({selectedFood.serving}): {selectedFood.calories} cal · {selectedFood.protein}g protein · {selectedFood.carbs}g carbs · {selectedFood.fat}g fat
            </p>
            <div className="form-group">
              <label>Quantity (servings)</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="0.5"
                max="10"
                step="0.5"
              />
              {quantity > 0 && (
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "6px" }}>
                  Total: {Math.round(selectedFood.calories * quantity)} cal · {Math.round(selectedFood.protein * quantity)}g P
                </p>
              )}
            </div>
            <div className="form-group" style={{ marginTop: "12px" }}>
              <label>Meal</label>
              <select value={selectedMeal} onChange={(e) => setSelectedMeal(e.target.value)}>
                {mealCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <button
              className="btn btn-primary btn-full"
              style={{ marginTop: "20px" }}
              onClick={handleAddFood}
            >
              Add to {selectedMeal}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Calories;
