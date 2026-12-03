import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import ProgressBar from "../components/ProgressBar.jsx";
import { useAppContext } from "../context/contextApi.jsx";
import { useToast } from "../store/useToast.js";
import { getFoodLog, getTodayWorkouts, getWaterIntake, setWaterIntake } from "../utils/storage.js";
import { calculateBMI } from "../utils/bmi.js";
import { calculateDailyCalories, calculateMacros } from "../utils/calories.js";
import "./Dashboard.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Dashboard({ onNavigate }) {
  const { user } = useAppContext();
  const showToast = useToast();
  const [foodLog, setFoodLogState] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [water, setWater] = useState(0);
  const [chartTimeframe, setChartTimeframe] = useState("This Week");

  const dailyCalories = calculateDailyCalories({
    weight: user.weight,
    height: user.height,
    age: user.age,
    gender: user.gender,
    goal: user.goal,
  });

  const macros = calculateMacros(dailyCalories, user.goal);
  const bmi = calculateBMI(user.weight, user.height);

  useEffect(() => {
    setFoodLogState(getFoodLog());
    setWorkouts(getTodayWorkouts());
    setWater(getWaterIntake());
  }, []);

  const consumed = foodLog.reduce((total, entry) => total + (entry.calories * (entry.quantity || 1)), 0);
  const proteinConsumed = foodLog.reduce((total, entry) => total + (entry.protein * (entry.quantity || 1)), 0);
  const carbsConsumed = foodLog.reduce((total, entry) => total + (entry.carbs * (entry.quantity || 1)), 0);
  const fatConsumed = foodLog.reduce((total, entry) => total + (entry.fat * (entry.quantity || 1)), 0);
  const remaining = Math.max(dailyCalories - consumed, 0);
  const caloriesBurned = workouts.reduce((total, w) => total + (w.caloriesBurned || 0), 0);

  function addWater(amount) {
    const newAmount = Math.max(0, parseFloat((water + amount).toFixed(2)));
    setWater(newAmount);
    setWaterIntake(newAmount);
    if (amount > 0) showToast(`+${amount}L water logged! 💧`, "success");
  }

  const weeklyCalorieData = [
    { day: "Mon", calories: 1420, goal: dailyCalories },
    { day: "Tue", calories: 1580, goal: dailyCalories },
    { day: "Wed", calories: 1350, goal: dailyCalories },
    { day: "Thu", calories: 1850, goal: dailyCalories, isPeak: true },
    { day: "Fri", calories: 1510, goal: dailyCalories },
    { day: "Sat", calories: 1690, goal: dailyCalories },
    { day: "Sun", calories: consumed > 0 ? consumed : dailyCalories, goal: dailyCalories },
  ];

  const nutrientData = [
    { name: "Carbs", value: carbsConsumed > 0 ? carbsConsumed : 160, color: "#60A5FA", percentage: "50%" },
    { name: "Protein", value: proteinConsumed > 0 ? proteinConsumed : 80, color: "#F472B6", percentage: "25%" },
    { name: "Fats", value: fatConsumed > 0 ? fatConsumed : 45, color: "#FBBF24", percentage: "20%" },
    { name: "Fiber & Others", value: 15, color: "#34D399", percentage: "5%" },
  ];

  const proteinPercent = Math.min(100, Math.round((proteinConsumed / (macros.protein || 1)) * 100));
  const circleRadius = 24;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (proteinPercent / 100) * circumference;

  let bmiCategory = "Normal";
  let bmiColor = "#34D399";
  if (bmi < 18.5) {
    bmiCategory = "Underweight";
    bmiColor = "#F59E0B";
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = "Overweight";
    bmiColor = "#F59E0B";
  } else if (bmi >= 30) {
    bmiCategory = "Obese";
    bmiColor = "#EF4444";
  }

  return (
    <div className="page-content dashboard-page-extended">
      <section className="welcome-banner-modern">
        <div className="welcome-banner-text">
          <div className="welcome-tag-pill">
            <span className="welcome-sparkle">✨</span> Daily Wellness Hub
          </div>
          <h2 className="welcome-title">Welcome Back! 👋</h2>
          <p className="welcome-subtitle">Here's your fitness overview for today</p>
          <div className="welcome-quick-metrics">
            <span className="welcome-metric-chip">
              <strong>Target:</strong> {dailyCalories} kcal
            </span>
            <span className="welcome-metric-chip">
              <strong>Goal:</strong> {user.goal === "lose" ? "Weight Loss" : user.goal === "gain" ? "Muscle Gain" : "Maintain Health"}
            </span>
            <span className="welcome-metric-chip">
              <strong>Streak:</strong> 5 Days Active 🔥
            </span>
          </div>
        </div>

        <div className="welcome-banner-art">
          <svg viewBox="0 0 280 200" fill="none" className="welcome-svg-illustration">
            <defs>
              <linearGradient id="artGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#EC4899" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="artGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="artCircle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="140" cy="100" r="85" fill="url(#artCircle)" />
            <circle cx="210" cy="50" r="28" fill="rgba(244, 114, 182, 0.15)" />
            <circle cx="70" cy="140" r="20" fill="rgba(56, 189, 248, 0.15)" />

            <path d="M 40 100 L 70 100 L 80 80 L 95 125 L 110 70 L 125 115 L 135 100 L 165 100" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
            
            <g transform="translate(160, 45)">
              <rect width="84" height="100" rx="18" fill="white" stroke="rgba(124, 58, 237, 0.15)" strokeWidth="1.5" style={{ filter: "drop-shadow(0 10px 20px rgba(124,58,237,0.12))" }} />
              <circle cx="42" cy="38" r="22" fill="url(#artGrad1)" />
              <path d="M 36 38 L 40 42 L 48 34" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <rect x="20" y="68" width="44" height="6" rx="3" fill="#EDE9FE" />
              <rect x="20" y="78" width="28" height="6" rx="3" fill="#FCE7F3" />
            </g>

            <g transform="translate(50, 40)">
              <rect width="40" height="40" rx="12" fill="white" stroke="rgba(244,114,182,0.2)" style={{ filter: "drop-shadow(0 6px 12px rgba(244,114,182,0.1))" }} />
              <text x="20" y="26" fontSize="18" textAnchor="middle">🔥</text>
            </g>
            <g transform="translate(75, 125)">
              <rect width="38" height="38" rx="12" fill="white" stroke="rgba(56,189,248,0.2)" style={{ filter: "drop-shadow(0 6px 12px rgba(56,189,248,0.1))" }} />
              <text x="19" y="25" fontSize="16" textAnchor="middle">💧</text>
            </g>
          </svg>
        </div>
      </section>

      <section className="dash-overview-section">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Today's Overview</h3>
            <p className="section-subtitle">Your wellness snapshot for today</p>
          </div>
          <span className="live-sync-subtle">
            <span className="live-sync-dot"></span> Live
          </span>
        </div>

        <div className="dash-hero-row">
          <div className="featured-goal-widget">
            <div className="goal-widget-inner">
              <div className="goal-ring-container">
                <svg width="140" height="140" viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="goalRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(124,58,237,0.1)" strokeWidth="8" />
                  <circle cx="60" cy="60" r="52" fill="none" stroke="url(#goalRingGrad)" strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 52}`}
                    strokeDashoffset={`${2 * Math.PI * 52 * (1 - Math.min(1, consumed / (dailyCalories || 1)))}`}
                    strokeLinecap="round" transform="rotate(-90 60 60)" />
                </svg>
                <div className="goal-ring-center">
                  <span className="goal-ring-percent">{Math.round((consumed / (dailyCalories || 1)) * 100)}%</span>
                  <span className="goal-ring-sub">consumed</span>
                </div>
              </div>
              <div className="goal-widget-text">
                <div className="goal-widget-label">DAILY GOAL</div>
                <div className="goal-widget-value">{dailyCalories}<span className="goal-widget-unit">kcal</span></div>
                <div className="goal-widget-stats">
                  <span className="goal-stat">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
                    {consumed} eaten
                  </span>
                  <span className="goal-stat">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    {remaining} left
                  </span>
                </div>
                <div className="goal-widget-target">
                  {user.goal === "lose" ? "Calorie deficit" : user.goal === "gain" ? "Calorie surplus" : "Maintenance"} target
                </div>
              </div>
            </div>
          </div>

          <div className="calories-overview-panel">
            <div className="cal-overview-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              <span>Calories Breakdown</span>
            </div>
            <div className="cal-overview-body">
              <div className="cal-row">
                <div className="cal-row-label">
                  <span className="cal-dot cal-dot-orange"></span>
                  Consumed
                </div>
                <div className="cal-row-value text-orange">{consumed} <span className="cal-row-unit">kcal</span></div>
              </div>
              <div className="cal-progress-track">
                <div className="cal-progress-consumed" style={{ width: `${Math.min(100, (consumed / (dailyCalories || 1)) * 100)}%` }}></div>
              </div>
              <div className="cal-row">
                <div className="cal-row-label">
                  <span className="cal-dot cal-dot-green"></span>
                  Remaining
                </div>
                <div className="cal-row-value text-green">{remaining} <span className="cal-row-unit">kcal</span></div>
              </div>
              <div className="cal-percentage-labels">
                <span>0%</span>
                <span>{Math.round((consumed / (dailyCalories || 1)) * 100)}% consumed</span>
                <span>100%</span>
              </div>
            </div>
            <div className="cal-overview-footer">
              <div className="cal-footer-stat">
                <span className="cal-footer-num">{Math.round((consumed / (dailyCalories || 1)) * 100)}%</span>
                <span className="cal-footer-label">of daily target</span>
              </div>
              <div className="cal-footer-stat">
                <span className="cal-footer-num">{foodLog.length}</span>
                <span className="cal-footer-label">meals logged</span>
              </div>
            </div>
          </div>
        </div>

        <div className="dash-triple-row">
          <div className="compact-widget compact-widget-protein">
            <div className="compact-widget-ring">
              <svg width="72" height="72" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(244,114,182,0.12)" strokeWidth="6" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#F472B6" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - proteinPercent / 100)}`}
                  strokeLinecap="round" transform="rotate(-90 40 40)" />
                <text x="40" y="38" fontSize="14" fontWeight="800" textAnchor="middle" fill="#DB2777">{proteinConsumed}</text>
                <text x="40" y="50" fontSize="8" fontWeight="500" textAnchor="middle" fill="var(--text-muted)">grams</text>
              </svg>
            </div>
            <div className="compact-widget-info">
              <div className="compact-widget-label">PROTEIN</div>
              <div className="compact-widget-value">{proteinConsumed}<span className="compact-widget-unit"> / {macros.protein}g</span></div>
              <div className="compact-widget-sub">Daily target</div>
            </div>
          </div>

          <div className="compact-widget compact-widget-water">
            <div className="water-visual">
              <div className="water-tube">
                <div className="water-fill" style={{ height: `${Math.min(100, (water / 3) * 100)}%` }}></div>
              </div>
              <div className="water-level-label">{Math.round((water / 3) * 100)}%</div>
            </div>
            <div className="compact-widget-info">
              <div className="compact-widget-label">WATER INTAKE</div>
              <div className="compact-widget-value">{water.toFixed(1)}<span className="compact-widget-unit"> / 3.0 L</span></div>
              <div className="water-controls">
                <button className="water-ctrl-btn" onClick={() => addWater(-0.25)} title="Remove 250ml">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <button className="water-ctrl-btn water-ctrl-add" onClick={() => addWater(0.25)} title="Add 250ml">+250ml</button>
                <button className="water-ctrl-btn water-ctrl-add" onClick={() => addWater(0.5)} title="Add 500ml">+500ml</button>
              </div>
            </div>
          </div>

          <div className="compact-widget compact-widget-weight">
            <div className="weight-icon-block">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="5" r="3"/>
                <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.23A2 2 0 0 0 4 21h16a2 2 0 0 0 1.9-2.77l-2.495-8.77A2 2 0 0 0 17.5 8z"/>
              </svg>
            </div>
            <div className="compact-widget-info">
              <div className="compact-widget-label">CURRENT WEIGHT</div>
              <div className="compact-widget-value weight-value-xl">{user.weight}<span className="compact-widget-unit"> kg</span></div>
              <div className="compact-widget-sub">Goal: {user.goal === "lose" ? "Weight Loss" : user.goal === "gain" ? "Weight Gain" : "Maintain"}</div>
            </div>
          </div>
        </div>

        <div className="dash-bottom-row">
          <div className="bmi-health-panel">
            <div className="bmi-panel-header">
              <div>
                <div className="compact-widget-label">BODY MASS INDEX</div>
                <div className="bmi-panel-value-row">
                  <span className="bmi-panel-value">{bmi}</span>
                  <span className="bmi-panel-category" style={{ color: bmiColor, background: `${bmiColor}14` }}>{bmiCategory}</span>
                </div>
              </div>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={bmiColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" x2="19" y1="8" y2="14"/>
                <line x1="22" x2="16" y1="11" y2="11"/>
              </svg>
            </div>
            <div className="bmi-spectrum">
              <div className="bmi-spectrum-bar">
                <div className="bmi-spec-seg" style={{ flex: 1, background: "linear-gradient(90deg, #FDE68A, #FBBF24)", borderRadius: "4px 0 0 4px" }}></div>
                <div className="bmi-spec-seg" style={{ flex: 1.3, background: "linear-gradient(90deg, #6EE7B7, #34D399)" }}></div>
                <div className="bmi-spec-seg" style={{ flex: 1, background: "linear-gradient(90deg, #FDBA74, #FB923C)" }}></div>
                <div className="bmi-spec-seg" style={{ flex: 0.7, background: "linear-gradient(90deg, #FCA5A5, #EF4444)", borderRadius: "0 4px 4px 0" }}></div>
                <div className="bmi-spec-marker" style={{ left: `${Math.min(100, Math.max(0, ((parseFloat(bmi) - 14) / 26) * 100))}%` }}>
                  <span className="bmi-spec-marker-label">{bmi}</span>
                </div>
              </div>
              <div className="bmi-spectrum-labels">
                <span>Underweight<br/><small>&lt;18.5</small></span>
                <span>Normal<br/><small>18.5–24.9</small></span>
                <span>Overweight<br/><small>25–29.9</small></span>
                <span>Obese<br/><small>≥30</small></span>
              </div>
            </div>
          </div>

          <div className="activity-panel">
            <div className="activity-panel-header">
              <div className="compact-widget-label">ACTIVITY TODAY</div>
              <div className="activity-ring-mini">
                <svg width="44" height="44" viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="19" fill="none" stroke="rgba(239,68,68,0.1)" strokeWidth="4"/>
                  <circle cx="25" cy="25" r="19" fill="none" stroke="#EF4444" strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 19}`}
                    strokeDashoffset={`${2 * Math.PI * 19 * (1 - Math.min(1, caloriesBurned / 500))}`}
                    strokeLinecap="round" transform="rotate(-90 25 25)"/>
                </svg>
              </div>
            </div>
            {caloriesBurned > 0 || workouts.length > 0 ? (
              <div className="activity-panel-stats">
                <div className="activity-big-stat">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                  <span className="activity-big-num">{caloriesBurned}</span>
                  <span className="activity-big-unit">kcal burned</span>
                </div>
                <div className="activity-big-stat">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>
                  <span className="activity-big-num">{workouts.length}</span>
                  <span className="activity-big-unit">workout{workouts.length === 1 ? "" : "s"}</span>
                </div>
              </div>
            ) : (
              <div className="activity-empty-state">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                <p className="activity-empty-title">No workouts yet</p>
                <p className="activity-empty-sub">Start your first workout today</p>
                <button className="activity-empty-btn" onClick={() => onNavigate("workout")}>View Workouts →</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="dashboard-analytics-section">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Performance Analytics</h3>
            <p className="section-subtitle">Weekly trends, nutrient distribution, and goal tracking</p>
          </div>
        </div>

        <div className="analytics-grid-3">
          <div className="analytics-card calorie-overview-card">
            <div className="analytics-card-header">
              <div>
                <h4 className="analytics-card-title">Calorie Overview</h4>
                <p className="analytics-card-subtitle">Daily intake vs target</p>
              </div>
              <div className="timeframe-selector">
                <span className="timeframe-pill active">{chartTimeframe}</span>
                <span className="peak-badge">🔥 Peak: 1,850 kcal</span>
              </div>
            </div>

            <div className="analytics-chart-container" style={{ width: "100%", height: 210 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyCalorieData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="calorieGradient" x1="0%" y1="0%" x2="0%" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={{ stroke: "var(--border-color)" }} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "14px",
                      boxShadow: "0 8px 24px rgba(124,58,237,0.12)",
                      fontSize: "12px",
                    }}
                    labelStyle={{ fontWeight: "700", color: "var(--text-primary)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="calories"
                    stroke="#7C3AED"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#calorieGradient)"
                    dot={{ fill: "#7C3AED", r: 4, strokeWidth: 2, stroke: "#FFF" }}
                    activeDot={{ r: 6, fill: "#EC4899" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-legend-row">
              <span className="chart-legend-item">
                <span className="legend-dot bg-purple"></span> Intake
              </span>
              <span className="chart-legend-item">
                <span className="legend-dot bg-green"></span> Daily Target: {dailyCalories} kcal
              </span>
            </div>
          </div>

          <div className="analytics-card nutrient-distribution-card">
            <div className="analytics-card-header">
              <div>
                <h4 className="analytics-card-title">Nutrient Distribution</h4>
                <p className="analytics-card-subtitle">Macronutrient split</p>
              </div>
            </div>

            <div className="donut-chart-wrapper">
              <div style={{ width: 140, height: 140, position: "relative" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={nutrientData}
                      cx="50%"
                      cy="50%"
                      innerRadius={44}
                      outerRadius={66}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {nutrientData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="var(--bg-card)" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center-label">
                  <span className="donut-center-val">100%</span>
                  <span className="donut-center-sub">Target</span>
                </div>
              </div>

              <div className="nutrient-legend-list">
                {nutrientData.map((item, i) => (
                  <div key={i} className="nutrient-legend-row">
                    <div className="nutrient-legend-left">
                      <span className="nutrient-legend-color" style={{ background: item.color }}></span>
                      <span className="nutrient-name">{item.name}</span>
                    </div>
                    <span className="nutrient-percent" style={{ color: item.color }}>{item.percentage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="analytics-card daily-progress-card">
            <div className="analytics-card-header">
              <div>
                <h4 className="analytics-card-title">Daily Goal Progress</h4>
                <p className="analytics-card-subtitle">Completion breakdown</p>
              </div>
            </div>

            <div className="goal-progress-list">
              <div className="goal-progress-item">
                <div className="goal-progress-meta">
                  <span className="goal-name">🔥 Calories</span>
                  <span className="goal-val">{consumed} / {dailyCalories} kcal ({Math.round((consumed / (dailyCalories || 1)) * 100)}%)</span>
                </div>
                <div className="goal-bar-bg">
                  <div className="goal-bar-fill fill-purple" style={{ width: `${Math.min(100, (consumed / (dailyCalories || 1)) * 100)}%` }}></div>
                </div>
              </div>

              <div className="goal-progress-item">
                <div className="goal-progress-meta">
                  <span className="goal-name">🥩 Protein</span>
                  <span className="goal-val">{proteinConsumed}g / {macros.protein}g ({proteinPercent}%)</span>
                </div>
                <div className="goal-bar-bg">
                  <div className="goal-bar-fill fill-pink" style={{ width: `${proteinPercent}%` }}></div>
                </div>
              </div>

              <div className="goal-progress-item">
                <div className="goal-progress-meta">
                  <span className="goal-name">💧 Water</span>
                  <span className="goal-val">{water.toFixed(1)}L / 3.0L ({Math.round((water / 3) * 100)}%)</span>
                </div>
                <div className="goal-bar-bg">
                  <div className="goal-bar-fill fill-blue" style={{ width: `${Math.min(100, (water / 3) * 100)}%` }}></div>
                </div>
              </div>

              <div className="goal-progress-item">
                <div className="goal-progress-meta">
                  <span className="goal-name">💪 Workouts</span>
                  <span className="goal-val">{workouts.length} / 1 Target ({workouts.length >= 1 ? "100%" : "0%"})</span>
                </div>
                <div className="goal-bar-bg">
                  <div className="goal-bar-fill fill-green" style={{ width: workouts.length >= 1 ? "100%" : "0%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-section-block">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Recent Activities</h3>
            <p className="section-subtitle">Your latest logged workouts, meals, and hydration events</p>
          </div>
          <button className="btn-action-link" onClick={() => onNavigate("workout")}>
            View All Activities →
          </button>
        </div>

        <div className="activity-cards-grid">
          <div className="activity-item-card">
            <div className="activity-icon-container bg-green-subtle">🚶</div>
            <div className="activity-details">
              <div className="activity-header-line">
                <span className="activity-title">Morning Walk</span>
                <span className="activity-time">7:00 AM</span>
              </div>
              <p className="activity-desc">Cardio & Movement • 3.2 km distance</p>
            </div>
            <div className="activity-stat-badge tag-green">
              +140 kcal
            </div>
          </div>

          <div className="activity-item-card">
            <div className="activity-icon-container bg-purple-subtle">🏋️</div>
            <div className="activity-details">
              <div className="activity-header-line">
                <span className="activity-title">Strength Training</span>
                <span className="activity-time">8:30 AM</span>
              </div>
              <p className="activity-desc">Upper Body & Core • 4 Sets • 12 Reps</p>
            </div>
            <div className="activity-stat-badge tag-purple">
              +280 kcal
            </div>
          </div>

          <div className="activity-item-card">
            <div className="activity-icon-container bg-blue-subtle">💧</div>
            <div className="activity-details">
              <div className="activity-header-line">
                <span className="activity-title">Hydration Intake</span>
                <span className="activity-time">10:15 AM</span>
              </div>
              <p className="activity-desc">Electrolyte Water • Hydration Boost</p>
            </div>
            <div className="activity-stat-badge tag-blue">
              +0.5 L
            </div>
          </div>

          <div className="activity-item-card">
            <div className="activity-icon-container bg-orange-subtle">🥗</div>
            <div className="activity-details">
              <div className="activity-header-line">
                <span className="activity-title">Healthy Lunch</span>
                <span className="activity-time">1:00 PM</span>
              </div>
              <p className="activity-desc">Grilled Chicken Bowl • 42g Protein</p>
            </div>
            <div className="activity-stat-badge tag-orange">
              520 kcal
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-section-block">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Quick Tools & Hubs</h3>
            <p className="section-subtitle">Direct shortcuts to specialized HealthHive modules</p>
          </div>
        </div>

        <div className="quick-tools-grid">
          <div className="quick-tool-card" onClick={() => onNavigate("bmi")}>
            <div className="quick-tool-icon bg-lavender-subtle">🧮</div>
            <div className="quick-tool-info">
              <h4 className="quick-tool-title">Fitness Calculator</h4>
              <p className="quick-tool-desc">Calculate BMI, BMR, Calorie Deficit & Macro splits</p>
            </div>
            <span className="quick-tool-arrow">→</span>
          </div>

          <div className="quick-tool-card" onClick={() => onNavigate("diet")}>
            <div className="quick-tool-icon bg-green-subtle">🥗</div>
            <div className="quick-tool-info">
              <h4 className="quick-tool-title">Diet Planner</h4>
              <p className="quick-tool-desc">Personalized meal plans for fat loss, muscle, or balance</p>
            </div>
            <span className="quick-tool-arrow">→</span>
          </div>

          <div className="quick-tool-card" onClick={() => onNavigate("gyms")}>
            <div className="quick-tool-icon bg-purple-subtle">🏋️</div>
            <div className="quick-tool-info">
              <h4 className="quick-tool-title">Gyms Nearby</h4>
              <p className="quick-tool-desc">Explore gyms, trainers, equipment, & reviews</p>
            </div>
            <span className="quick-tool-arrow">→</span>
          </div>

          <div className="quick-tool-card" onClick={() => onNavigate("supplements")}>
            <div className="quick-tool-icon bg-pink-subtle">💊</div>
            <div className="quick-tool-info">
              <h4 className="quick-tool-title">Supplements Guide</h4>
              <p className="quick-tool-desc">Whey protein, creatine dosing & brand comparisons</p>
            </div>
            <span className="quick-tool-arrow">→</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section-block">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Today's Recommendations</h3>
            <p className="section-subtitle">Smart health insights tailored to your fitness objectives</p>
          </div>
        </div>

        <div className="recommendations-grid">
          <div className="recommendation-card border-purple">
            <div className="rec-badge-pill tag-purple">Suggested Workout</div>
            <div className="rec-icon-box">⚡</div>
            <h4 className="rec-title">Upper Body Power & Core</h4>
            <p className="rec-desc">45 min high-intensity resistance training focusing on chest, shoulders & abdominals.</p>
            <button className="rec-action-btn" onClick={() => onNavigate("workout")}>Start Workout →</button>
          </div>

          <div className="recommendation-card border-blue">
            <div className="rec-badge-pill tag-blue">Hydration Alert</div>
            <div className="rec-icon-box">💧</div>
            <h4 className="rec-title">Pre-Workout Hydration</h4>
            <p className="rec-desc">Drink 500ml of water 30 minutes before your workout to sustain muscle endurance.</p>
            <button className="rec-action-btn" onClick={() => addWater(0.5)}>Log 500ml +</button>
          </div>

          <div className="recommendation-card border-pink">
            <div className="rec-badge-pill tag-pink">Nutrition Tip</div>
            <div className="rec-icon-box">🥑</div>
            <h4 className="rec-title">High Protein Snack</h4>
            <p className="rec-desc">Greek yogurt with chia seeds and mixed berries yields 22g protein with low glycemic index.</p>
            <button className="rec-action-btn" onClick={() => onNavigate("diet")}>View Recipes →</button>
          </div>

          <div className="recommendation-card border-green">
            <div className="rec-badge-pill tag-green">Daily Milestone</div>
            <div className="rec-icon-box">🎯</div>
            <h4 className="rec-title">Weekly Consistency</h4>
            <p className="rec-desc">You are on a 5-day active streak! Complete 1 more workout to unlock your weekly trophy.</p>
            <button className="rec-action-btn" onClick={() => onNavigate("workout")}>Log Workout →</button>
          </div>
        </div>
      </section>

      <section className="dashboard-section-block">
        <div className="section-header-row">
          <div>
            <h3 className="section-title">Weekly Fitness Summary</h3>
            <p className="section-subtitle">Aggregate performance indicators for the past 7 days</p>
          </div>
        </div>

        <div className="weekly-summary-grid">
          <div className="weekly-stat-card">
            <div className="weekly-stat-top">
              <span className="weekly-stat-icon">🔥</span>
              <span className="weekly-delta tag-green">+12% vs last wk</span>
            </div>
            <div className="weekly-stat-value">2,450 <span className="weekly-stat-unit">kcal</span></div>
            <div className="weekly-stat-label">Total Calories Burned</div>
            <div className="weekly-progress-mini">
              <div className="weekly-progress-fill bg-orange" style={{ width: "78%" }}></div>
            </div>
          </div>

          <div className="weekly-stat-card">
            <div className="weekly-stat-top">
              <span className="weekly-stat-icon">🥩</span>
              <span className="weekly-delta tag-purple">94% Consistency</span>
            </div>
            <div className="weekly-stat-value">78 <span className="weekly-stat-unit">g / day</span></div>
            <div className="weekly-stat-label">Average Daily Protein</div>
            <div className="weekly-progress-mini">
              <div className="weekly-progress-fill bg-pink" style={{ width: "94%" }}></div>
            </div>
          </div>

          <div className="weekly-stat-card">
            <div className="weekly-stat-top">
              <span className="weekly-stat-icon">💧</span>
              <span className="weekly-delta tag-blue">5 / 7 Days Met</span>
            </div>
            <div className="weekly-stat-value">2.6 <span className="weekly-stat-unit">L / day</span></div>
            <div className="weekly-stat-label">Hydration Average</div>
            <div className="weekly-progress-mini">
              <div className="weekly-progress-fill bg-blue" style={{ width: "86%" }}></div>
            </div>
          </div>

          <div className="weekly-stat-card">
            <div className="weekly-stat-top">
              <span className="weekly-stat-icon">💪</span>
              <span className="weekly-delta tag-green">Goal Achieved 🎉</span>
            </div>
            <div className="weekly-stat-value">4 <span className="weekly-stat-unit">sessions</span></div>
            <div className="weekly-stat-label">Workouts Completed</div>
            <div className="weekly-progress-mini">
              <div className="weekly-progress-fill bg-purple" style={{ width: "100%" }}></div>
            </div>
          </div>

          <div className="weekly-stat-card">
            <div className="weekly-stat-top">
              <span className="weekly-stat-icon">📉</span>
              <span className="weekly-delta tag-green">Healthy Deficit</span>
            </div>
            <div className="weekly-stat-value">-0.8 <span className="weekly-stat-unit">kg</span></div>
            <div className="weekly-stat-label">Weight Change This Week</div>
            <div className="weekly-progress-mini">
              <div className="weekly-progress-fill bg-green" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
