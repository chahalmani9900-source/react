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
