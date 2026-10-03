export function calculateDailyCalories({ weight, height, age, gender, goal }) {
  if (!weight || !height || !age) return 2000;

  let bmr;
  if (gender === "female") {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  }

  let tdee = bmr * 1.55;

  switch (goal) {
    case "weight-loss":
      tdee = tdee - 500;
      break;
    case "muscle-gain":
      tdee = tdee + 400;
      break;
    case "maintenance":
    case "general-fitness":
    default:
      break;
  }

  return Math.round(tdee);
}

export function calculateMacros(calories, goal) {
  let proteinPct, carbsPct, fatPct;

  switch (goal) {
    case "weight-loss":
      proteinPct = 0.35;
      carbsPct = 0.35;
      fatPct = 0.30;
      break;
    case "muscle-gain":
      proteinPct = 0.30;
      carbsPct = 0.45;
      fatPct = 0.25;
      break;
    default:
      proteinPct = 0.25;
      carbsPct = 0.45;
      fatPct = 0.30;
  }

  return {
    protein: Math.round((calories * proteinPct) / 4),
    carbs: Math.round((calories * carbsPct) / 4),
    fat: Math.round((calories * fatPct) / 9),
  };
}
