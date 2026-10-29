export const proteinProducts = [
  { id: 1, name: "MuscleBlaze Raw Whey", type: "Whey Concentrate", proteinPerServing: 24, calories: 120, servings: 33, price: 1899, serving: "30g" },
  { id: 2, name: "Optimum Nutrition Gold Standard", type: "Whey Isolate", proteinPerServing: 24, calories: 120, servings: 29, price: 4299, serving: "31g" },
  { id: 3, name: "MyProtein Impact Whey", type: "Whey Concentrate", proteinPerServing: 21, calories: 103, servings: 40, price: 2199, serving: "25g" },
  { id: 4, name: "Dymatize ISO 100", type: "Whey Isolate", proteinPerServing: 25, calories: 110, servings: 25, price: 5499, serving: "32g" },
  { id: 5, name: "Oziva Plant Protein", type: "Plant Protein", proteinPerServing: 25, calories: 130, servings: 16, price: 1499, serving: "40g" },
  { id: 6, name: "Boldfit Plant Protein", type: "Plant Protein", proteinPerServing: 22, calories: 125, servings: 20, price: 1199, serving: "35g" },
  { id: 7, name: "AS-IT-IS Whey Protein", type: "Whey Concentrate", proteinPerServing: 24, calories: 119, servings: 33, price: 1649, serving: "30g" },
  { id: 8, name: "MuscleTech NitroTech", type: "Whey Isolate", proteinPerServing: 30, calories: 160, servings: 22, price: 4799, serving: "44g" },
];

export const creatineProducts = [
  { id: 1, name: "MuscleBlaze Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 83, price: 799, totalCreatine: 250 },
  { id: 2, name: "Optimum Nutrition Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 57, price: 1499, totalCreatine: 171 },
  { id: 3, name: "MyProtein Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 83, price: 999, totalCreatine: 250 },
  { id: 4, name: "AS-IT-IS Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 699, price: 699, totalCreatine: 250 },
  { id: 5, name: "MuscleTech Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 80, price: 1299, totalCreatine: 240 },
  { id: 6, name: "GNC Creatine", type: "Monohydrate", creatinePerServing: 3, servings: 83, price: 1199, totalCreatine: 250 },
];

export const supplementInfo = {
  protein: {
    purpose: "Helps build and repair muscle tissue after workouts",
    when: "Post-workout or as a meal supplement",
    who: "Anyone looking to increase protein intake",
    dosage: "20-40g per serving, 1-2 times daily",
    types: [
      { name: "Whey Concentrate", description: "Most common, affordable, 70-80% protein", absorption: "Fast" },
      { name: "Whey Isolate", description: "Higher purity, 90%+ protein, low lactose", absorption: "Very Fast" },
      { name: "Plant Protein", description: "Vegan-friendly, from pea/soy/rice", absorption: "Moderate" },
    ],
  },
  creatine: {
    purpose: "Increases energy (ATP) for high-intensity exercises",
    when: "Daily, with water or post-workout shake",
    who: "Those doing strength training or HIIT",
    dosage: "3-5g daily (maintenance), 20g/day for 5-7 days (loading phase)",
    types: [
      { name: "Creatine Monohydrate", description: "Most researched and effective form", absorption: "Good" },
      { name: "Creatine HCL", description: "More soluble, smaller dose needed", absorption: "Fast" },
      { name: "Buffered Creatine", description: "Higher pH, may reduce bloating", absorption: "Good" },
    ],
  },
};
