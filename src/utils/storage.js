const KEYS = {
  USER: "healthHiveUser",
  FOOD_LOG: "healthHiveFoodLog",
  WORKOUTS: "healthHiveWorkouts",
  PROGRESS: "healthHiveProgress",
  FEEDBACK: "healthHiveFeedback",
  WATER: "healthHiveWater",
};

export function saveUser(user) {
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export function getUser() {
  const data = localStorage.getItem(KEYS.USER);
  return data ? JSON.parse(data) : null;
}

export function updateUser(updates) {
  const user = getUser();
  if (user) {
    const updatedUser = { ...user, ...updates };
    saveUser(updatedUser);
    return updatedUser;
  }
  return null;
}

export function logout() {
  localStorage.removeItem(KEYS.USER);
}

export function getAllUsers() {
  const data = localStorage.getItem("healthHiveAllUsers");
  return data ? JSON.parse(data) : [];
}

export function registerUser(user) {
  const users = getAllUsers();
  if (users.find(u => u.email === user.email)) {
    return false;
  }
  users.push(user);
  localStorage.setItem("healthHiveAllUsers", JSON.stringify(users));
  return true;
}

export function validateLogin(email, password) {
  const users = getAllUsers();
  return users.find(u => u.email === email && u.password === password) || null;
}

export function getFoodLog() {
  const data = localStorage.getItem(KEYS.FOOD_LOG);
  if (!data) return [];
  const log = JSON.parse(data);
  const today = new Date().toDateString();
  return log.filter(entry => new Date(entry.date).toDateString() === today);
}

export function getAllFoodLogs() {
  const data = localStorage.getItem(KEYS.FOOD_LOG);
  return data ? JSON.parse(data) : [];
}

export function addFoodEntry(entry) {
  const log = getAllFoodLogs();
  log.push({ ...entry, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(KEYS.FOOD_LOG, JSON.stringify(log));
}

export function removeFoodEntry(id) {
  const log = getAllFoodLogs();
  const updated = log.filter(entry => entry.id !== id);
  localStorage.setItem(KEYS.FOOD_LOG, JSON.stringify(updated));
}

export function getWorkouts() {
  const data = localStorage.getItem(KEYS.WORKOUTS);
  return data ? JSON.parse(data) : [];
}

export function getTodayWorkouts() {
  const workouts = getWorkouts();
  const today = new Date().toDateString();
  return workouts.filter(w => new Date(w.date).toDateString() === today);
}

export function addWorkout(workout) {
  const workouts = getWorkouts();
  workouts.push({ ...workout, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(KEYS.WORKOUTS, JSON.stringify(workouts));
}

export function removeWorkout(id) {
  const workouts = getWorkouts();
  const updated = workouts.filter(w => w.id !== id);
  localStorage.setItem(KEYS.WORKOUTS, JSON.stringify(updated));
}

export function updateWorkout(id, updates) {
  const workouts = getWorkouts();
  const index = workouts.findIndex(w => w.id === id);
  if (index !== -1) {
    workouts[index] = { ...workouts[index], ...updates };
    localStorage.setItem(KEYS.WORKOUTS, JSON.stringify(workouts));
  }
}

export function addProgressEntry(entry) {
  const progress = getProgress();
  progress.push({ ...entry, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
}

export function getProgress() {
  const data = localStorage.getItem(KEYS.PROGRESS);
  return data ? JSON.parse(data) : [];
}

export function saveFeedback(feedback) {
  const all = getFeedback();
  all.push({ ...feedback, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(KEYS.FEEDBACK, JSON.stringify(all));
}

export function getFeedback() {
  const data = localStorage.getItem(KEYS.FEEDBACK);
  return data ? JSON.parse(data) : [];
}

export function getWaterIntake() {
  const data = localStorage.getItem(KEYS.WATER);
  if (!data) return 0;
  const record = JSON.parse(data);
  if (new Date(record.date).toDateString() === new Date().toDateString()) {
    return record.amount;
  }
  return 0;
}

export function setWaterIntake(amount) {
  localStorage.setItem(KEYS.WATER, JSON.stringify({
    amount,
    date: new Date().toISOString(),
  }));
}
