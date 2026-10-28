export function validateRequiredText(value, label, minLength = 1) {
  const text = String(value ?? "").trim();

  if (!text) {
    return `${label} is required.`;
  }

  if (text.length < minLength) {
    return `${label} must be at least ${minLength} characters.`;
  }

  return "";
}

export function validateNumberRange(value, label, min, max = Infinity) {
  if (value === "" || value === null || value === undefined) {
    return `${label} is required.`;
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    return `${label} must be a valid number.`;
  }

  if (number < min) {
    return `${label} must be at least ${min}.`;
  }

  if (Number.isFinite(max) && number > max) {
    return `${label} must be no more than ${max}.`;
  }

  return "";
}

export function validateSignupForm({
  name,
  email,
  password,
  confirmPassword,
  age,
  height,
  weight,
}) {
  const nameError = validateRequiredText(name, "Name", 3);
  if (nameError) return nameError;

  const emailError = validateRequiredText(email, "Email");
  if (emailError) return emailError;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (password !== confirmPassword) return "Passwords do not match.";

  const ageError = validateNumberRange(age, "Age", 10, 100);
  if (ageError) return ageError;

  const heightError = validateNumberRange(height, "Height", 50, 250);
  if (heightError) return heightError;

  return validateNumberRange(weight, "Weight", 20, 300);
}