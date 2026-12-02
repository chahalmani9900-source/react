import React, { useState, useEffect } from "react";
import { getProteinProducts, getCreatineProducts, getSupplementInfo } from "../services/supplementService.js";
import { useAppContext } from "../context/contextApi.jsx";
import { validateNumberRange } from "./formvalidation.js";
import { useToast } from "../store/useToast.js";
import { calculateProteinNeeds, assessProteinIntake, getProteinRanges } from "../utils/protein.js";
import "./Supplements.css";
import "../components/Card.css";
import "../components/Button.css";
import "../components/Input.css";

function Supplements() {
  const { user } = useAppContext();
  const showToast = useToast();
  const [activeTab, setActiveTab] = useState("protein-calc");
  const [proteinProducts, setProteinProducts] = useState([]);
  const [creatineProducts, setCreatineProducts] = useState([]);
  const [supplementInfoData, setSupplementInfoData] = useState(null);

  const [calcWeight, setCalcWeight] = useState(user?.weight || "");
  const [calcGoal, setCalcGoal] = useState(user?.goal || "general-fitness");
  const [currentProtein, setCurrentProtein] = useState("");
  const [proteinResult, setProteinResult] = useState(null);

  const [proteinSort, setProteinSort] = useState({ key: "proteinPerServing", dir: "desc" });
  const [creatineSort, setCreatineSort] = useState({ key: "creatinePerServing", dir: "desc" });

  useEffect(() => {
    async function loadData() {
      const pp = await getProteinProducts();
      const cp = await getCreatineProducts();
      const si = await getSupplementInfo();
      setProteinProducts(pp);
      setCreatineProducts(cp);
      setSupplementInfoData(si);
    }
    loadData();
  }, []);

  function handleProteinCalc() {
    const weightError = validateNumberRange(calcWeight, "Weight", 20);
    if (weightError) {
      showToast(weightError, "error");
      return;
    }

    if (currentProtein !== "") {
      const proteinError = validateNumberRange(currentProtein, "Protein intake", 0);
      if (proteinError) {
        showToast(proteinError, "error");
        return;
      }
    }

    const needs = calculateProteinNeeds(Number(calcWeight), calcGoal);
    let assessment = null;
    if (currentProtein) {
      assessment = assessProteinIntake(Number(currentProtein), Number(calcWeight), calcGoal);
    }
    setProteinResult({ needs, assessment });
    showToast("Protein needs calculated! 💪", "success");
  }

  function sortedProtein() {
    const sorted = [...proteinProducts].sort((a, b) => {
      const aVal = proteinSort.key === "value" ? (a.proteinPerServing * a.servings) / a.price * 100 : a[proteinSort.key];
      const bVal = proteinSort.key === "value" ? (b.proteinPerServing * b.servings) / b.price * 100 : b[proteinSort.key];
      return proteinSort.dir === "desc" ? bVal - aVal : aVal - bVal;
    });
    return sorted;
  }

  function sortedCreatine() {
    const sorted = [...creatineProducts].sort((a, b) => {
      const aVal = creatineSort.key === "costPerServing" ? a.price / a.servings : a[creatineSort.key];
      const bVal = creatineSort.key === "costPerServing" ? b.price / b.servings : b[creatineSort.key];
      return creatineSort.dir === "desc" ? bVal - aVal : aVal - bVal;
    });
    return sorted;
  }

  function handleProteinSort(key) {
    setProteinSort((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "desc" ? "asc" : "desc",
    }));
  }

  function handleCreatineSort(key) {
    setCreatineSort((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "desc" ? "asc" : "desc",
    }));
  }

  const ranges = getProteinRanges();

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>💊 Supplements</h1>
        <p>Calculate protein needs and compare supplement products</p>
      </div>

      <div className="tabs supplement-tabs">
        <button className={`tab ${activeTab === "protein-calc" ? "active" : ""}`} onClick={() => setActiveTab("protein-calc")}>
          🧮 Protein Calculator
        </button>
        <button className={`tab ${activeTab === "protein-compare" ? "active" : ""}`} onClick={() => setActiveTab("protein-compare")}>
          🥤 Protein Comparison
        </button>
        <button className={`tab ${activeTab === "creatine-compare" ? "active" : ""}`} onClick={() => setActiveTab("creatine-compare")}>
          ⚡ Creatine Comparison
        </button>
        <button className={`tab ${activeTab === "info" ? "active" : ""}`} onClick={() => setActiveTab("info")}>
          📖 Info
        </button>
      </div>

      {activeTab === "protein-calc" && (
        <div>
          <div className="card" style={{ maxWidth: "600px" }}>
            <h3 style={{ marginBottom: "16px" }}>Daily Protein Calculator</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="form-group">
                <label>Your Weight (kg)</label>
                <input type="number" value={calcWeight} onChange={(e) => setCalcWeight(e.target.value)} placeholder="70" min="20" />
              </div>
              <div className="form-group">
                <label>Fitness Goal</label>
                <select value={calcGoal} onChange={(e) => setCalcGoal(e.target.value)}>
                  <option value="general-fitness">General Fitness</option>
                  <option value="muscle-gain">Muscle Gain</option>
                  <option value="weight-loss">Weight Loss</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div className="form-group">
                <label>Current Daily Protein Intake (g) — optional</label>
                <input type="number" value={currentProtein} onChange={(e) => setCurrentProtein(e.target.value)} placeholder="e.g., 80" min="0" />
              </div>
              <button className="btn btn-primary" onClick={handleProteinCalc}>Calculate</button>
            </div>
          </div>

          {proteinResult && (
            <div className="protein-result" style={{ marginTop: "20px" }}>
              <h3 style={{ marginBottom: "12px" }}>Your Recommended Protein Intake</h3>
              <div className="protein-range">
                {proteinResult.needs.min}–{proteinResult.needs.max}
                <span className="protein-unit"> g/day</span>
              </div>
              <p style={{ color: "var(--text-secondary)", marginTop: "8px" }}>
                Based on {calcWeight}kg body weight for {proteinResult.needs.label}
                <br />
                ({proteinResult.needs.rangePerKg.min}–{proteinResult.needs.rangePerKg.max} g/kg)
              </p>
              {proteinResult.assessment && (
                <div style={{ marginTop: "16px", padding: "16px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)", borderLeft: `4px solid ${proteinResult.assessment.color}` }}>
                  <strong style={{ color: proteinResult.assessment.color }}>Current intake: {currentProtein}g/day</strong>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "4px" }}>{proteinResult.assessment.message}</p>
                </div>
              )}
            </div>
          )}

          <div className="card" style={{ marginTop: "24px" }}>
            <h3 style={{ marginBottom: "16px" }}>Protein Ranges by Goal</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              {Object.entries(ranges).map(([key, range]) => (
                <div key={key} style={{ padding: "16px", background: "var(--bg-input)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontWeight: "700", marginBottom: "4px" }}>{range.label}</div>
                  <div style={{ color: "var(--primary)", fontSize: "1.1rem", fontWeight: "700" }}>{range.min}–{range.max} g/kg</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "protein-compare" && (
        <div className="card">
          <h3 style={{ marginBottom: "16px" }}>Protein Product Comparison</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "16px", fontStyle: "italic" }}>
            ⚠️ Demo data. Click column headers to sort. Prices are approximate.
          </p>
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th onClick={() => handleProteinSort("type")}>Type</th>
                  <th onClick={() => handleProteinSort("proteinPerServing")} className={proteinSort.key === "proteinPerServing" ? "sorted" : ""}>
                    Protein/Serving {proteinSort.key === "proteinPerServing" && (proteinSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleProteinSort("calories")} className={proteinSort.key === "calories" ? "sorted" : ""}>
                    Calories {proteinSort.key === "calories" && (proteinSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleProteinSort("servings")}>Servings</th>
                  <th onClick={() => handleProteinSort("price")} className={proteinSort.key === "price" ? "sorted" : ""}>
                    Price (₹) {proteinSort.key === "price" && (proteinSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleProteinSort("value")} className={proteinSort.key === "value" ? "sorted" : ""}>
                    Value Score {proteinSort.key === "value" && (proteinSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedProtein().map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: "600" }}>{p.name}</td>
                    <td>{p.type}</td>
                    <td style={{ color: "var(--primary)", fontWeight: "600" }}>{p.proteinPerServing}g</td>
                    <td>{p.calories}</td>
                    <td>{p.servings}</td>
                    <td>₹{p.price}</td>
                    <td style={{ color: "var(--accent-orange)", fontWeight: "600" }}>
                      {((p.proteinPerServing * p.servings) / p.price * 100).toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "creatine-compare" && (
        <div className="card">
          <h3 style={{ marginBottom: "16px" }}>Creatine Product Comparison</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "16px", fontStyle: "italic" }}>
            ⚠️ Demo data. Click column headers to sort.
          </p>
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Type</th>
                  <th onClick={() => handleCreatineSort("creatinePerServing")}>
                    Creatine/Serving {creatineSort.key === "creatinePerServing" && (creatineSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleCreatineSort("servings")}>Servings</th>
                  <th onClick={() => handleCreatineSort("price")} className={creatineSort.key === "price" ? "sorted" : ""}>
                    Price (₹) {creatineSort.key === "price" && (creatineSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleCreatineSort("costPerServing")} className={creatineSort.key === "costPerServing" ? "sorted" : ""}>
                    ₹/Serving {creatineSort.key === "costPerServing" && (creatineSort.dir === "desc" ? "↓" : "↑")}
                  </th>
                  <th onClick={() => handleCreatineSort("totalCreatine")}>Total (g)</th>
                </tr>
              </thead>
              <tbody>
                {sortedCreatine().map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: "600" }}>{c.name}</td>
                    <td>{c.type}</td>
                    <td style={{ color: "var(--primary)", fontWeight: "600" }}>{c.creatinePerServing}g</td>
                    <td>{c.servings}</td>
                    <td>₹{c.price}</td>
                    <td style={{ color: "var(--accent-orange)", fontWeight: "600" }}>
                      ₹{(c.price / c.servings).toFixed(1)}
                    </td>
                    <td>{c.totalCreatine}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "info" && supplementInfoData && (
        <div>
          <div className="supplement-info-grid">
            <div className="supplement-info-card">
              <h4>🥤 Protein</h4>
              <p><strong>Purpose:</strong> {supplementInfoData.protein.purpose}</p>
              <p><strong>When:</strong> {supplementInfoData.protein.when}</p>
              <p><strong>Who:</strong> {supplementInfoData.protein.who}</p>
              <p><strong>Dosage:</strong> {supplementInfoData.protein.dosage}</p>
              <h4 style={{ marginTop: "16px" }}>Types:</h4>
              {supplementInfoData.protein.types.map((t, i) => (
                <div key={i} style={{ padding: "8px", background: "var(--bg-input)", borderRadius: "6px", marginTop: "8px", fontSize: "0.85rem" }}>
                  <strong>{t.name}</strong> — {t.description}
                  <br /><span style={{ color: "var(--text-muted)" }}>Absorption: {t.absorption}</span>
                </div>
              ))}
            </div>
            <div className="supplement-info-card">
              <h4>⚡ Creatine</h4>
              <p><strong>Purpose:</strong> {supplementInfoData.creatine.purpose}</p>
              <p><strong>When:</strong> {supplementInfoData.creatine.when}</p>
              <p><strong>Who:</strong> {supplementInfoData.creatine.who}</p>
              <p><strong>Dosage:</strong> {supplementInfoData.creatine.dosage}</p>
              <h4 style={{ marginTop: "16px" }}>Types:</h4>
              {supplementInfoData.creatine.types.map((t, i) => (
                <div key={i} style={{ padding: "8px", background: "var(--bg-input)", borderRadius: "6px", marginTop: "8px", fontSize: "0.85rem" }}>
                  <strong>{t.name}</strong> — {t.description}
                  <br /><span style={{ color: "var(--text-muted)" }}>Absorption: {t.absorption}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ marginTop: "20px" }}>
            <h3 style={{ marginBottom: "12px" }}>🔑 Key Difference</h3>
            <p style={{ color: "var(--text-secondary)" }}>
              <strong>Protein</strong> helps build and repair muscles (structural role), while <strong>Creatine</strong> increases energy (ATP) for high-intensity exercises (energy role). 
              They serve different purposes and can be used together for optimal results.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Supplements;
