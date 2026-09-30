import { foods } from "../data/foods.js";

export async function getFoods() {
  return foods;
}

export async function searchFoods(query) {
  if (!query) return foods;
  const lowerQuery = query.toLowerCase();
  return foods.filter(food =>
    food.name.toLowerCase().includes(lowerQuery)
  );
}

export async function getFoodById(id) {
  return foods.find(food => food.id === id);
}
