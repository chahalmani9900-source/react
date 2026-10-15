const proteinRanges = {
  "general-fitness": { min: 1.2, max: 1.6, label: "General Fitness" },
  "muscle-gain":     { min: 1.6, max: 2.2, label: "Muscle Gain" },
  "weight-loss":     { min: 1.4, max: 2.0, label: "Weight Loss" },
  "maintenance":     { min: 1.2, max: 1.8, label: "Maintenance" },
};

export function calculateProteinNeeds(weight, goal) {
  if (!weight || weight <= 0) {
    return { min: 0, max: 0, label: "", rangePerKg: { min: 0, max: 0 } };
  }

  const range = proteinRanges[goal] || proteinRanges["general-fitness"];

  return {
    min: Math.round(weight * range.min),
    max: Math.round(weight * range.max),
    label: range.label,
    rangePerKg: { min: range.min, max: range.max },
  };
}

export function getProteinRanges() {
  return proteinRanges;
}

export function assessProteinIntake(current, weight, goal) {
  const needs = calculateProteinNeeds(weight, goal);
  
  if (current < needs.min) {
    return {
      status: "low",
      color: "#ef4444",
      message: `You are consuming ${needs.min - current}g less than the minimum recommended range.`,
    };
  }
  if (current > needs.max) {
    return {
      status: "high",
      color: "#f59e0b",
      message: `You are consuming ${current - needs.max}g more than the recommended range. This is generally safe but consult a professional.`,
    };
  }
  return {
    status: "optimal",
    color: "#22c55e",
    message: "Your protein intake is within the optimal range for your goal!",
  };
}
