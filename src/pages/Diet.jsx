import React, { useState } from "react";
import { useAppContext } from "../context/contextApi.jsx";
import { dietPlans, goalOptions, dietTypeOptions } from "../data/dietPlans.js";
import "./Diet.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Diet() {
  const { user } = useAppContext();
  const [selectedGoal, setSelectedGoal] = useState(user?.goal || "general-fitness");
  const [selectedType, setSelectedType] = useState("vegetarian");

  const planKey = `${selectedGoal}_${selectedType}`;
  const plan = dietPlans[planKey];

  const mealConfig = {
    Breakfast: {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>
          <path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
        </svg>
      ),
      color: "#F59E0B",
      subtitle: "Start your day right"
    },
    Lunch: {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
          <line x1="6" x2="18" y1="17" y2="17"/>
        </svg>
      ),
      color: "#10B981",
      subtitle: "Power up for the afternoon"
    },
    Snack: {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
          <line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
        </svg>
      ),
      color: "#EC4899",
      subtitle: "A light bite"
    },
    Dinner: {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/>
          <path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.49a2 2 0 0 1 2.43 1.46l.45 1.8"/>
        </svg>
      ),
      color: "#8B5CF6",
      subtitle: "Wind down with a good meal"
    },
  };

  const totalMacroCals = plan
    ? (plan.totalProtein * 4) + (plan.totalCarbs * 4) + (plan.totalFat * 9)
    : 0;
  const proteinPercent = totalMacroCals > 0 ? Math.round((plan.totalProtein * 4 / totalMacroCals) * 100) : 0;
  const carbsPercent = totalMacroCals > 0 ? Math.round((plan.totalCarbs * 4 / totalMacroCals) * 100) : 0;
  const fatPercent = totalMacroCals > 0 ? 100 - proteinPercent - carbsPercent : 0;

  function getMealCalories(items) {
    return items.reduce((sum, item) => sum + item.calories, 0);
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: 10 }}>
            <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
            <line x1="6" x2="18" y1="17" y2="17"/>
          </svg>
          Diet Planner
        </h1>
        <p>Your personalized nutrition plan based on fitness goals and dietary preferences</p>
      </div>

      <div className="diet-selector">
        <div className="form-group">
          <label>Fitness Goal</label>
          <select value={selectedGoal} onChange={(e) => setSelectedGoal(e.target.value)}>
            {goalOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Diet Type</label>
          <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            {dietTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {plan ? (
        <>
          <div style={{ marginBottom: 8 }}>
            <div className="compact-widget-label" style={{ marginBottom: 16 }}>TODAY'S NUTRITION TARGET</div>
          </div>
          <div className="diet-totals">
            <div className="diet-total-item">
              <div className="diet-total-value">{plan.totalCalories}</div>
              <div className="diet-total-label">Calories</div>
            </div>
            <div className="diet-total-item">
              <div className="diet-total-value">{plan.totalProtein}g</div>
              <div className="diet-total-label">Protein</div>
            </div>
            <div className="diet-total-item">
              <div className="diet-total-value">{plan.totalCarbs}g</div>
              <div className="diet-total-label">Carbs</div>
            </div>
            <div className="diet-total-item">
              <div className="diet-total-value">{plan.totalFat}g</div>
              <div className="diet-total-label">Fat</div>
            </div>
          </div>

          <div className="diet-plan-layout">
            <div className="diet-meals-column">
              <div className="compact-widget-label" style={{ marginBottom: 4 }}>TODAY'S MEAL PLAN</div>
              {Object.entries(plan.meals).map(([mealName, items]) => {
                const config = mealConfig[mealName] || { icon: null, color: "#7C3AED", subtitle: "" };
                const mealCal = getMealCalories(items);
                return (
                  <div key={mealName} className="diet-meal-card">
                    <div className="diet-meal-title">
                      <span className="meal-title-left">
                        <span className="meal-accent-dot" style={{ background: config.color }}></span>
                        {config.icon}
                        {mealName}
                      </span>
                      <span className="meal-total-cal">{mealCal} kcal</span>
                    </div>
                    <div className="diet-meal-items">
                      {items.map((item, index) => (
                        <div key={index} className="diet-meal-item">
                          <div>
                            <span className="diet-meal-item-name">{item.food}</span>
                            <span className="diet-meal-item-portion">{item.portion}</span>
                          </div>
                          <div className="meal-item-macros">
                            <span className="macro-cal">{item.calories} kcal</span>
                            <span className="macro-protein">{item.protein}g P</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="diet-nutrition-sidebar">
              <div className="sidebar-section-title">Nutrition Summary</div>
              <div className="sidebar-total-cal">{plan.totalCalories} <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>kcal</span></div>
              <div className="sidebar-total-label">Daily target</div>
              <div className="sidebar-progress-bar">
                <div className="sidebar-progress-fill" style={{ width: '100%' }}></div>
              </div>

              <div className="sidebar-macro-list">
                <div className="sidebar-macro-item">
                  <span className="sidebar-macro-name">Protein</span>
                  <span className="sidebar-macro-val">{plan.totalProtein}g</span>
                </div>
                <div className="sidebar-macro-item">
                  <span className="sidebar-macro-name">Carbs</span>
                  <span className="sidebar-macro-val">{plan.totalCarbs}g</span>
                </div>
                <div className="sidebar-macro-item">
                  <span className="sidebar-macro-name">Fat</span>
                  <span className="sidebar-macro-val">{plan.totalFat}g</span>
                </div>
              </div>

              <div className="sidebar-divider"></div>

              <div className="macro-split-title" style={{ marginTop: 20 }}>Macro Split</div>
              <div className="macro-split-list">
                <div className="macro-split-row">
                  <span className="macro-split-label">
                    <span className="macro-split-dot" style={{ background: '#F472B6' }}></span>
                    Protein
                  </span>
                  <span className="macro-split-percent">{proteinPercent}%</span>
                </div>
                <div className="macro-split-row">
                  <span className="macro-split-label">
                    <span className="macro-split-dot" style={{ background: '#38BDF8' }}></span>
                    Carbs
                  </span>
                  <span className="macro-split-percent">{carbsPercent}%</span>
                </div>
                <div className="macro-split-row">
                  <span className="macro-split-label">
                    <span className="macro-split-dot" style={{ background: '#FBBF24' }}></span>
                    Fat
                  </span>
                  <span className="macro-split-percent">{fatPercent}%</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="macroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F472B6"/>
                      <stop offset="100%" stopColor="#EC4899"/>
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r="48" fill="none" stroke="var(--bg-input)" strokeWidth="12"/>
                  <circle cx="60" cy="60" r="48" fill="none" stroke="#F472B6" strokeWidth="12"
                    strokeDasharray={`${2 * Math.PI * 48 * proteinPercent / 100} ${2 * Math.PI * 48}`}
                    strokeLinecap="round" transform="rotate(-90 60 60)" opacity="0.9"/>
                  <circle cx="60" cy="60" r="48" fill="none" stroke="#38BDF8" strokeWidth="12"
                    strokeDasharray={`${2 * Math.PI * 48 * carbsPercent / 100} ${2 * Math.PI * 48}`}
                    strokeLinecap="round"
                    transform={`rotate(${-90 + 360 * proteinPercent / 100} 60 60)`} opacity="0.9"/>
                  <circle cx="60" cy="60" r="48" fill="none" stroke="#FBBF24" strokeWidth="12"
                    strokeDasharray={`${2 * Math.PI * 48 * fatPercent / 100} ${2 * Math.PI * 48}`}
                    strokeLinecap="round"
                    transform={`rotate(${-90 + 360 * (proteinPercent + carbsPercent) / 100} 60 60)`} opacity="0.9"/>
                  <text x="60" y="56" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--text-primary)">{plan.totalCalories}</text>
                  <text x="60" y="72" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-muted)">KCAL</text>
                </svg>
              </div>
            </div>
          </div>

          <p style={{ marginTop: "24px", fontSize: "0.8rem", color: "var(--text-muted)", fontStyle: "italic" }}>
            ⚠️ This is a sample diet plan using demo data. Consult a nutritionist for personalized advice.
          </p>
        </>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
              <line x1="6" x2="18" y1="17" y2="17"/>
            </svg>
          </div>
          <p>Select a goal and diet type to view a meal plan</p>
        </div>
      )}
    </div>
  );
}

export default Diet;
