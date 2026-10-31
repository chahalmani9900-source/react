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


// Search the Open Food Facts API when a food is not in our local list.
export async function searchFoodsOnline(query, { signal } = {}) {
  const searchText = String(query ?? "").trim();

  // Do not send an API request for a very short search.
  if (searchText.length < 2) return [];

  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(searchText)}&search_simple=1&action=process&json=1&page_size=8&fields=code,product_name,brands,nutriments`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("Food search failed. Please try again.");
  }

  const data = await response.json();

  // Convert API data into the same format used by HealthHive.
  return (data.products || [])
    .filter((item) => item.product_name)
    .map((item) => {
      const nutrition = item.nutriments || {};
      return {
        id: `off-${item.code}`,
        name: item.product_name,
        brand: item.brands || "Open Food Facts",
        calories: Number(nutrition["energy-kcal_100g"] || 0),
        protein: Number(nutrition.proteins_100g || 0),
        carbs: Number(nutrition.carbohydrates_100g || 0),
        fat: Number(nutrition.fat_100g || 0),
        serving: "100g",
      };
    });
}
