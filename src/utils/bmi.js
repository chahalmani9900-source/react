export function calculateBMI(weight, height) {
  const w = parseFloat(weight);
  const h = parseFloat(height);

  if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
    return 0;
  }
  
  // Robust bounds checking to prevent absurd results
  if (h < 50 || h > 300 || w < 10 || w > 500) {
    return 0;
  }

  const heightInMeters = h / 100;
  const bmi = w / (heightInMeters * heightInMeters);
  return Math.round(bmi * 10) / 10;
}

export function getBMICategory(bmi) {
  if (!bmi || isNaN(bmi) || bmi <= 0) return { label: "—", color: "#6b7280", description: "Enter your details to calculate BMI" };
  if (bmi < 16) return { label: "Severe Thinness", color: "#2563eb", description: "You are significantly below a healthy weight range. Please consult a healthcare professional." };
  if (bmi < 18.5) return { label: "Mild Thinness", color: "#3b82f6", description: "You are below the healthy weight range. Consider increasing your calorie intake." };
  if (bmi < 25) return { label: "Normal", color: "#22c55e", description: "You are in the healthy weight range. Keep up the good work!" };
  if (bmi < 30) return { label: "Overweight", color: "#f59e0b", description: "You are above the healthy weight range. Consider adjusting your diet and exercise." };
  if (bmi < 35) return { label: "Obese Class I", color: "#ef4444", description: "You are significantly above the healthy weight range. Please consult a healthcare professional." };
  return { label: "Obese Class II+", color: "#b91c1c", description: "You are at a very high risk weight category. Please consult a healthcare professional immediately." };
}

export function getBMIScale() {
  return [
    { min: 0, max: 16, label: "Severe Thin", color: "#2563eb" },
    { min: 16, max: 18.5, label: "Mild Thin", color: "#3b82f6" },
    { min: 18.5, max: 25, label: "Normal", color: "#22c55e" },
    { min: 25, max: 30, label: "Overweight", color: "#f59e0b" },
    { min: 30, max: 35, label: "Obese I", color: "#ef4444" },
    { min: 35, max: 50, label: "Obese II+", color: "#b91c1c" },
  ];
}
