import test from "node:test";
import assert from "node:assert/strict";
import { searchFoodsOnline } from "../src/services/foodService.js";

// Test 1: API data is converted into HealthHive's food format.
test("food search returns food details", async () => {
  const oldFetch = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({
      products: [{
        code: "123",
        product_name: "Sample Oats",
        brands: "Demo",
        nutriments: {
          "energy-kcal_100g": 380,
          proteins_100g: 13,
          carbohydrates_100g: 67,
          fat_100g: 7,
        },
      }],
    }),
  });

  try {
    const result = await searchFoodsOnline("oats");
    assert.equal(result[0].name, "Sample Oats");
    assert.equal(result[0].calories, 380);
  } finally {
    globalThis.fetch = oldFetch;
  }
});

// Test 2: Very short searches do not call the API.
test("short search returns an empty list", async () => {
  assert.deepEqual(await searchFoodsOnline(" "), []);
});

// Test 3: An unsuccessful API response creates an error.
test("API error is handled", async () => {
  const oldFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: false });

  try {
    await assert.rejects(searchFoodsOnline("oats"));
  } finally {
    globalThis.fetch = oldFetch;
  }
});
