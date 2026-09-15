import { exercises } from "../data/workouts.js";

export async function getExercises() {
  return exercises;
}

export async function getExerciseById(id) {
  return exercises.find(ex => ex.id === id);
}

export async function getExercisesByCategory(category) {
  if (!category || category === "all") return exercises;
  return exercises.filter(ex => ex.category === category);
}
