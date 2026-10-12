export const dietPlans = {
  "weight-loss_vegetarian": {
    goal: "Weight Loss", type: "Vegetarian",
    totalCalories: 1600, totalProtein: 70, totalCarbs: 200, totalFat: 55,
    meals: {
      Breakfast: [
        { food: "Oats with Milk", portion: "1 bowl", calories: 200, protein: 10, carbs: 35, fat: 4 },
        { food: "Banana", portion: "1 medium", calories: 105, protein: 1, carbs: 27, fat: 0 },
      ],
      Lunch: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Paneer Sabzi", portion: "1 small bowl", calories: 180, protein: 12, carbs: 6, fat: 12 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Apple", portion: "1 medium", calories: 95, protein: 0.5, carbs: 25, fat: 0 },
        { food: "Curd", portion: "1 small bowl", calories: 80, protein: 7, carbs: 4, fat: 4 },
      ],
      Dinner: [
        { food: "Roti", portion: "1 piece", calories: 120, protein: 3.5, carbs: 20, fat: 3.5 },
        { food: "Mixed Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
        { food: "Tofu Curry", portion: "1 small bowl", calories: 120, protein: 10, carbs: 5, fat: 7 },
      ],
    },
  },
  "weight-loss_non-vegetarian": {
    goal: "Weight Loss", type: "Non-Vegetarian",
    totalCalories: 1700, totalProtein: 110, totalCarbs: 170, totalFat: 55,
    meals: {
      Breakfast: [
        { food: "Eggs (Boiled)", portion: "3 eggs", calories: 234, protein: 18, carbs: 2, fat: 15 },
        { food: "Oats", portion: "1 small bowl", calories: 120, protein: 4, carbs: 22, fat: 2 },
      ],
      Lunch: [
        { food: "Rice", portion: "1 small bowl", calories: 130, protein: 3, carbs: 28, fat: 0.3 },
        { food: "Chicken Breast", portion: "150g", calories: 250, protein: 47, carbs: 0, fat: 5 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Yogurt", portion: "1 bowl", calories: 98, protein: 11, carbs: 3, fat: 4 },
        { food: "Orange", portion: "1 medium", calories: 62, protein: 1, carbs: 15, fat: 0 },
      ],
      Dinner: [
        { food: "Fish Curry", portion: "150g", calories: 180, protein: 26, carbs: 3, fat: 7 },
        { food: "Roti", portion: "1 piece", calories: 120, protein: 3.5, carbs: 20, fat: 3.5 },
        { food: "Vegetables", portion: "1 bowl", calories: 80, protein: 3, carbs: 12, fat: 2 },
      ],
    },
  },
  "weight-loss_eggetarian": {
    goal: "Weight Loss", type: "Eggetarian",
    totalCalories: 1650, totalProtein: 85, totalCarbs: 185, totalFat: 55,
    meals: {
      Breakfast: [
        { food: "Egg Omelette", portion: "2 eggs", calories: 180, protein: 12, carbs: 2, fat: 14 },
        { food: "Toast", portion: "2 slices", calories: 140, protein: 4, carbs: 26, fat: 2 },
      ],
      Lunch: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Egg Curry", portion: "2 eggs", calories: 200, protein: 14, carbs: 6, fat: 14 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Fruit Bowl", portion: "1 bowl", calories: 120, protein: 2, carbs: 30, fat: 0.5 },
        { food: "Boiled Egg", portion: "1 egg", calories: 78, protein: 6, carbs: 1, fat: 5 },
      ],
      Dinner: [
        { food: "Roti", portion: "1 piece", calories: 120, protein: 3.5, carbs: 20, fat: 3.5 },
        { food: "Paneer Sabzi", portion: "1 bowl", calories: 200, protein: 14, carbs: 6, fat: 14 },
        { food: "Curd", portion: "1 bowl", calories: 98, protein: 11, carbs: 3, fat: 4 },
      ],
    },
  },

  "muscle-gain_vegetarian": {
    goal: "Muscle Gain", type: "Vegetarian",
    totalCalories: 2800, totalProtein: 130, totalCarbs: 350, totalFat: 90,
    meals: {
      Breakfast: [
        { food: "Oats with Milk & Banana", portion: "1 large bowl", calories: 350, protein: 15, carbs: 55, fat: 8 },
        { food: "Peanut Butter Toast", portion: "2 slices", calories: 330, protein: 12, carbs: 30, fat: 18 },
      ],
      Lunch: [
        { food: "Rice", portion: "2 bowls", calories: 260, protein: 5, carbs: 56, fat: 0.6 },
        { food: "Rajma", portion: "1 large bowl", calories: 200, protein: 13, carbs: 33, fat: 1 },
        { food: "Paneer", portion: "150g", calories: 400, protein: 27, carbs: 9, fat: 30 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Whey Protein Shake", portion: "1 scoop", calories: 120, protein: 24, carbs: 3, fat: 1 },
        { food: "Almonds", portion: "30g", calories: 175, protein: 6, carbs: 6, fat: 15 },
        { food: "Banana", portion: "1 medium", calories: 105, protein: 1, carbs: 27, fat: 0 },
      ],
      Dinner: [
        { food: "Roti", portion: "3 pieces", calories: 360, protein: 10.5, carbs: 60, fat: 10.5 },
        { food: "Chole", portion: "1 large bowl", calories: 220, protein: 12, carbs: 36, fat: 3.5 },
        { food: "Curd", portion: "1 bowl", calories: 98, protein: 11, carbs: 3, fat: 4 },
      ],
    },
  },
  "muscle-gain_non-vegetarian": {
    goal: "Muscle Gain", type: "Non-Vegetarian",
    totalCalories: 3000, totalProtein: 180, totalCarbs: 320, totalFat: 95,
    meals: {
      Breakfast: [
        { food: "Eggs (Boiled)", portion: "4 eggs", calories: 312, protein: 24, carbs: 2, fat: 20 },
        { food: "Oats with Milk", portion: "1 large bowl", calories: 250, protein: 10, carbs: 40, fat: 5 },
        { food: "Banana", portion: "1 medium", calories: 105, protein: 1, carbs: 27, fat: 0 },
      ],
      Lunch: [
        { food: "Rice/Roti", portion: "2 bowls / 3 roti", calories: 350, protein: 8, carbs: 70, fat: 3 },
        { food: "Chicken Breast", portion: "200g", calories: 330, protein: 62, carbs: 0, fat: 7 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Whey Protein Shake", portion: "1 scoop", calories: 120, protein: 24, carbs: 3, fat: 1 },
        { food: "Peanut Butter", portion: "2 tbsp", calories: 190, protein: 7, carbs: 7, fat: 16 },
      ],
      Dinner: [
        { food: "Chicken/Fish", portion: "200g", calories: 300, protein: 45, carbs: 0, fat: 12 },
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
      ],
    },
  },
  "muscle-gain_eggetarian": {
    goal: "Muscle Gain", type: "Eggetarian",
    totalCalories: 2900, totalProtein: 150, totalCarbs: 330, totalFat: 90,
    meals: {
      Breakfast: [
        { food: "Egg Omelette", portion: "4 eggs", calories: 360, protein: 24, carbs: 4, fat: 28 },
        { food: "Paratha", portion: "2 pieces", calories: 520, protein: 10, carbs: 72, fat: 20 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Rice", portion: "2 bowls", calories: 260, protein: 5, carbs: 56, fat: 0.6 },
        { food: "Paneer / Egg Curry", portion: "large", calories: 350, protein: 25, carbs: 8, fat: 25 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
      ],
      Snack: [
        { food: "Protein Shake", portion: "1 scoop", calories: 120, protein: 24, carbs: 3, fat: 1 },
        { food: "Almonds & Banana", portion: "30g + 1", calories: 280, protein: 7, carbs: 33, fat: 15 },
      ],
      Dinner: [
        { food: "Roti", portion: "3 pieces", calories: 360, protein: 10.5, carbs: 60, fat: 10.5 },
        { food: "Egg Bhurji", portion: "3 eggs", calories: 250, protein: 18, carbs: 4, fat: 18 },
        { food: "Curd", portion: "1 bowl", calories: 98, protein: 11, carbs: 3, fat: 4 },
      ],
    },
  },

  "maintenance_vegetarian": {
    goal: "Maintenance", type: "Vegetarian",
    totalCalories: 2200, totalProtein: 90, totalCarbs: 280, totalFat: 70,
    meals: {
      Breakfast: [
        { food: "Poha", portion: "1 plate", calories: 180, protein: 4, carbs: 32, fat: 4.5 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Paneer Sabzi", portion: "1 bowl", calories: 250, protein: 16, carbs: 8, fat: 18 },
        { food: "Salad + Curd", portion: "1 each", calories: 145, protein: 13, carbs: 11, fat: 5 },
      ],
      Snack: [
        { food: "Fruit + Yogurt", portion: "1 bowl", calories: 180, protein: 5, carbs: 35, fat: 2 },
        { food: "Almonds", portion: "20g", calories: 115, protein: 4, carbs: 4, fat: 10 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Mixed Vegetables", portion: "1 bowl", calories: 120, protein: 5, carbs: 18, fat: 4 },
        { food: "Chole / Rajma", portion: "1 bowl", calories: 160, protein: 9, carbs: 27, fat: 3 },
      ],
    },
  },
  "maintenance_non-vegetarian": {
    goal: "Maintenance", type: "Non-Vegetarian",
    totalCalories: 2300, totalProtein: 130, totalCarbs: 260, totalFat: 75,
    meals: {
      Breakfast: [
        { food: "Eggs + Toast", portion: "2 eggs, 2 toast", calories: 300, protein: 16, carbs: 28, fat: 14 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Rice", portion: "1 bowl", calories: 130, protein: 3, carbs: 28, fat: 0.3 },
        { food: "Chicken Curry", portion: "150g", calories: 280, protein: 35, carbs: 5, fat: 14 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Yogurt + Fruit", portion: "1 bowl", calories: 170, protein: 12, carbs: 20, fat: 5 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Fish / Chicken", portion: "150g", calories: 200, protein: 30, carbs: 2, fat: 8 },
        { food: "Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
      ],
    },
  },
  "maintenance_eggetarian": {
    goal: "Maintenance", type: "Eggetarian",
    totalCalories: 2250, totalProtein: 100, totalCarbs: 270, totalFat: 72,
    meals: {
      Breakfast: [
        { food: "Egg Dosa", portion: "2 pieces", calories: 380, protein: 16, carbs: 42, fat: 16 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Rice", portion: "1 bowl", calories: 130, protein: 3, carbs: 28, fat: 0.3 },
        { food: "Egg Curry", portion: "2 eggs", calories: 200, protein: 14, carbs: 6, fat: 14 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Boiled Eggs + Fruit", portion: "2 eggs + fruit", calories: 260, protein: 14, carbs: 28, fat: 11 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Paneer", portion: "100g", calories: 265, protein: 18, carbs: 6, fat: 20 },
        { food: "Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
      ],
    },
  },

  "general-fitness_vegetarian": {
    goal: "General Fitness", type: "Vegetarian",
    totalCalories: 2000, totalProtein: 80, totalCarbs: 260, totalFat: 65,
    meals: {
      Breakfast: [
        { food: "Idli with Chutney", portion: "4 pieces", calories: 200, protein: 8, carbs: 36, fat: 2 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Chole", portion: "1 bowl", calories: 160, protein: 9, carbs: 27, fat: 3 },
        { food: "Curd", portion: "1 bowl", calories: 98, protein: 11, carbs: 3, fat: 4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Fruit Salad", portion: "1 bowl", calories: 130, protein: 2, carbs: 32, fat: 0.5 },
        { food: "Nuts Mix", portion: "25g", calories: 150, protein: 5, carbs: 6, fat: 13 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Paneer / Tofu", portion: "100g", calories: 200, protein: 15, carbs: 5, fat: 14 },
        { food: "Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
      ],
    },
  },
  "general-fitness_non-vegetarian": {
    goal: "General Fitness", type: "Non-Vegetarian",
    totalCalories: 2100, totalProtein: 120, totalCarbs: 240, totalFat: 68,
    meals: {
      Breakfast: [
        { food: "Eggs + Oats", portion: "2 eggs + 1 bowl", calories: 306, protein: 17, carbs: 28, fat: 14 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Rice / Roti", portion: "1 bowl / 2 roti", calories: 260, protein: 6, carbs: 50, fat: 3 },
        { food: "Chicken / Fish", portion: "150g", calories: 220, protein: 35, carbs: 2, fat: 8 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Yogurt + Fruit", portion: "1 bowl", calories: 170, protein: 12, carbs: 20, fat: 5 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Egg Bhurji / Fish", portion: "medium", calories: 220, protein: 20, carbs: 4, fat: 14 },
        { food: "Vegetables", portion: "1 bowl", calories: 100, protein: 4, carbs: 15, fat: 3 },
      ],
    },
  },
  "general-fitness_eggetarian": {
    goal: "General Fitness", type: "Eggetarian",
    totalCalories: 2050, totalProtein: 95, totalCarbs: 250, totalFat: 67,
    meals: {
      Breakfast: [
        { food: "Egg Sandwich", portion: "2 eggs + bread", calories: 320, protein: 16, carbs: 30, fat: 16 },
        { food: "Milk", portion: "1 glass", calories: 150, protein: 8, carbs: 12, fat: 8 },
      ],
      Lunch: [
        { food: "Rice", portion: "1 bowl", calories: 130, protein: 3, carbs: 28, fat: 0.3 },
        { food: "Egg Curry", portion: "2 eggs", calories: 200, protein: 14, carbs: 6, fat: 14 },
        { food: "Dal", portion: "1 bowl", calories: 120, protein: 9, carbs: 20, fat: 0.4 },
        { food: "Salad", portion: "1 bowl", calories: 45, protein: 2, carbs: 8, fat: 1 },
      ],
      Snack: [
        { food: "Fruit + Curd", portion: "1 bowl each", calories: 220, protein: 13, carbs: 28, fat: 5 },
      ],
      Dinner: [
        { food: "Roti", portion: "2 pieces", calories: 240, protein: 7, carbs: 40, fat: 7 },
        { food: "Paneer Sabzi", portion: "1 bowl", calories: 250, protein: 16, carbs: 8, fat: 18 },
        { food: "Boiled Egg", portion: "1 egg", calories: 78, protein: 6, carbs: 1, fat: 5 },
      ],
    },
  },
};

export const goalOptions = [
  { value: "weight-loss", label: "Weight Loss" },
  { value: "muscle-gain", label: "Muscle Gain" },
  { value: "maintenance", label: "Maintenance" },
  { value: "general-fitness", label: "General Fitness" },
];

export const dietTypeOptions = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "non-vegetarian", label: "Non-Vegetarian" },
  { value: "eggetarian", label: "Eggetarian" },
];
