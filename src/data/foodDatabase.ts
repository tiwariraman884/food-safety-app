import { FoodItem } from '@/types/health';

export const foodDatabase: FoodItem[] = [
  // Fruits
  { id: 'apple', name: 'Apple', category: 'Fruits', servingSize: '100g', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, glycemicIndex: 36 },
  { id: 'banana', name: 'Banana', category: 'Fruits', servingSize: '100g', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, glycemicIndex: 51 },
  { id: 'orange', name: 'Orange', category: 'Fruits', servingSize: '100g', calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4, glycemicIndex: 43 },
  { id: 'strawberry', name: 'Strawberry', category: 'Fruits', servingSize: '100g', calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2, glycemicIndex: 40 },
  { id: 'blueberry', name: 'Blueberry', category: 'Fruits', servingSize: '100g', calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4, glycemicIndex: 53 },
  { id: 'mango', name: 'Mango', category: 'Fruits', servingSize: '100g', calories: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6, glycemicIndex: 51 },
  { id: 'grapes', name: 'Grapes', category: 'Fruits', servingSize: '100g', calories: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, glycemicIndex: 59 },
  { id: 'watermelon', name: 'Watermelon', category: 'Fruits', servingSize: '100g', calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2, fiber: 0.4, glycemicIndex: 76 },
  { id: 'pineapple', name: 'Pineapple', category: 'Fruits', servingSize: '100g', calories: 50, protein: 0.5, carbs: 13, fat: 0.1, fiber: 1.4, glycemicIndex: 59 },
  { id: 'papaya', name: 'Papaya', category: 'Fruits', servingSize: '100g', calories: 43, protein: 0.5, carbs: 11, fat: 0.3, fiber: 1.7, glycemicIndex: 60 },
  
  // Vegetables
  { id: 'broccoli', name: 'Broccoli', category: 'Vegetables', servingSize: '100g', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, glycemicIndex: 10 },
  { id: 'spinach', name: 'Spinach', category: 'Vegetables', servingSize: '100g', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, glycemicIndex: 15 },
  { id: 'carrot', name: 'Carrot', category: 'Vegetables', servingSize: '100g', calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8, glycemicIndex: 39 },
  { id: 'tomato', name: 'Tomato', category: 'Vegetables', servingSize: '100g', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, glycemicIndex: 38 },
  { id: 'cucumber', name: 'Cucumber', category: 'Vegetables', servingSize: '100g', calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, glycemicIndex: 15 },
  { id: 'bell-pepper', name: 'Bell Pepper', category: 'Vegetables', servingSize: '100g', calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1, glycemicIndex: 15 },
  { id: 'cauliflower', name: 'Cauliflower', category: 'Vegetables', servingSize: '100g', calories: 25, protein: 1.9, carbs: 5, fat: 0.3, fiber: 2, glycemicIndex: 15 },
  { id: 'lettuce', name: 'Lettuce', category: 'Vegetables', servingSize: '100g', calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, fiber: 1.3, glycemicIndex: 15 },
  { id: 'onion', name: 'Onion', category: 'Vegetables', servingSize: '100g', calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, glycemicIndex: 10 },
  { id: 'potato', name: 'Potato', category: 'Vegetables', servingSize: '100g', calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.1, glycemicIndex: 78 },
  
  // Grains
  { id: 'white-rice', name: 'White Rice (cooked)', category: 'Grains', servingSize: '100g', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, glycemicIndex: 73 },
  { id: 'brown-rice', name: 'Brown Rice (cooked)', category: 'Grains', servingSize: '100g', calories: 112, protein: 2.6, carbs: 24, fat: 0.9, fiber: 1.8, glycemicIndex: 68 },
  { id: 'quinoa', name: 'Quinoa (cooked)', category: 'Grains', servingSize: '100g', calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8, glycemicIndex: 53 },
  { id: 'oats', name: 'Oats', category: 'Grains', servingSize: '100g', calories: 389, protein: 16.9, carbs: 66, fat: 6.9, fiber: 10.6, glycemicIndex: 55 },
  { id: 'whole-wheat-bread', name: 'Whole Wheat Bread', category: 'Grains', servingSize: '100g', calories: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 7, glycemicIndex: 74 },
  { id: 'white-bread', name: 'White Bread', category: 'Grains', servingSize: '100g', calories: 265, protein: 9, carbs: 49, fat: 3.2, fiber: 2.7, glycemicIndex: 75 },
  { id: 'pasta', name: 'Pasta (cooked)', category: 'Grains', servingSize: '100g', calories: 131, protein: 5, carbs: 25, fat: 1.1, fiber: 1.8, glycemicIndex: 49 },
  { id: 'barley', name: 'Barley (cooked)', category: 'Grains', servingSize: '100g', calories: 123, protein: 2.3, carbs: 28, fat: 0.4, fiber: 3.8, glycemicIndex: 28 },
  
  // Proteins - Meat
  { id: 'chicken-breast', name: 'Chicken Breast (cooked)', category: 'Proteins', servingSize: '100g', calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, glycemicIndex: 0 },
  { id: 'chicken-thigh', name: 'Chicken Thigh (cooked)', category: 'Proteins', servingSize: '100g', calories: 209, protein: 26, carbs: 0, fat: 11, fiber: 0, glycemicIndex: 0 },
  { id: 'beef-lean', name: 'Lean Beef (cooked)', category: 'Proteins', servingSize: '100g', calories: 250, protein: 26, carbs: 0, fat: 15, fiber: 0, glycemicIndex: 0 },
  { id: 'pork-lean', name: 'Lean Pork (cooked)', category: 'Proteins', servingSize: '100g', calories: 242, protein: 27, carbs: 0, fat: 14, fiber: 0, glycemicIndex: 0 },
  { id: 'lamb', name: 'Lamb (cooked)', category: 'Proteins', servingSize: '100g', calories: 294, protein: 25, carbs: 0, fat: 21, fiber: 0, glycemicIndex: 0 },
  { id: 'turkey', name: 'Turkey (cooked)', category: 'Proteins', servingSize: '100g', calories: 189, protein: 29, carbs: 0, fat: 7, fiber: 0, glycemicIndex: 0 },
  
  // Proteins - Fish & Seafood
  { id: 'salmon', name: 'Salmon (cooked)', category: 'Proteins', servingSize: '100g', calories: 206, protein: 22, carbs: 0, fat: 13, fiber: 0, glycemicIndex: 0 },
  { id: 'tuna', name: 'Tuna (cooked)', category: 'Proteins', servingSize: '100g', calories: 132, protein: 28, carbs: 0, fat: 1.3, fiber: 0, glycemicIndex: 0 },
  { id: 'shrimp', name: 'Shrimp (cooked)', category: 'Proteins', servingSize: '100g', calories: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0, glycemicIndex: 0 },
  { id: 'cod', name: 'Cod (cooked)', category: 'Proteins', servingSize: '100g', calories: 105, protein: 23, carbs: 0, fat: 0.9, fiber: 0, glycemicIndex: 0 },
  { id: 'tilapia', name: 'Tilapia (cooked)', category: 'Proteins', servingSize: '100g', calories: 128, protein: 26, carbs: 0, fat: 2.7, fiber: 0, glycemicIndex: 0 },
  
  // Proteins - Eggs & Dairy
  { id: 'egg-whole', name: 'Egg (whole)', category: 'Proteins', servingSize: '100g', calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, glycemicIndex: 0 },
  { id: 'egg-white', name: 'Egg White', category: 'Proteins', servingSize: '100g', calories: 52, protein: 11, carbs: 0.7, fat: 0.2, fiber: 0, glycemicIndex: 0 },
  { id: 'milk-whole', name: 'Whole Milk', category: 'Dairy', servingSize: '100ml', calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0, glycemicIndex: 39 },
  { id: 'milk-skim', name: 'Skim Milk', category: 'Dairy', servingSize: '100ml', calories: 34, protein: 3.4, carbs: 5, fat: 0.1, fiber: 0, glycemicIndex: 37 },
  { id: 'yogurt-plain', name: 'Plain Yogurt', category: 'Dairy', servingSize: '100g', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0, glycemicIndex: 36 },
  { id: 'greek-yogurt', name: 'Greek Yogurt', category: 'Dairy', servingSize: '100g', calories: 97, protein: 9, carbs: 3.9, fat: 5, fiber: 0, glycemicIndex: 11 },
  { id: 'cheese-cheddar', name: 'Cheddar Cheese', category: 'Dairy', servingSize: '100g', calories: 403, protein: 25, carbs: 1.3, fat: 33, fiber: 0, glycemicIndex: 0 },
  { id: 'cottage-cheese', name: 'Cottage Cheese', category: 'Dairy', servingSize: '100g', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, fiber: 0, glycemicIndex: 10 },
  
  // Legumes
  { id: 'chickpeas', name: 'Chickpeas (cooked)', category: 'Legumes', servingSize: '100g', calories: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6, glycemicIndex: 28 },
  { id: 'lentils', name: 'Lentils (cooked)', category: 'Legumes', servingSize: '100g', calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 7.9, glycemicIndex: 32 },
  { id: 'black-beans', name: 'Black Beans (cooked)', category: 'Legumes', servingSize: '100g', calories: 132, protein: 8.9, carbs: 24, fat: 0.5, fiber: 8.7, glycemicIndex: 30 },
  { id: 'kidney-beans', name: 'Kidney Beans (cooked)', category: 'Legumes', servingSize: '100g', calories: 127, protein: 8.7, carbs: 23, fat: 0.5, fiber: 6.4, glycemicIndex: 24 },
  { id: 'soybeans', name: 'Soybeans (cooked)', category: 'Legumes', servingSize: '100g', calories: 173, protein: 16.6, carbs: 9.9, fat: 9, fiber: 6, glycemicIndex: 16 },
  { id: 'tofu', name: 'Tofu', category: 'Legumes', servingSize: '100g', calories: 76, protein: 8, carbs: 1.9, fat: 4.8, fiber: 0.3, glycemicIndex: 15 },
  
  // Nuts & Seeds
  { id: 'almonds', name: 'Almonds', category: 'Nuts & Seeds', servingSize: '100g', calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5, glycemicIndex: 0 },
  { id: 'walnuts', name: 'Walnuts', category: 'Nuts & Seeds', servingSize: '100g', calories: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7, glycemicIndex: 0 },
  { id: 'cashews', name: 'Cashews', category: 'Nuts & Seeds', servingSize: '100g', calories: 553, protein: 18, carbs: 30, fat: 44, fiber: 3.3, glycemicIndex: 22 },
  { id: 'peanuts', name: 'Peanuts', category: 'Nuts & Seeds', servingSize: '100g', calories: 567, protein: 26, carbs: 16, fat: 49, fiber: 8.5, glycemicIndex: 14 },
  { id: 'chia-seeds', name: 'Chia Seeds', category: 'Nuts & Seeds', servingSize: '100g', calories: 486, protein: 17, carbs: 42, fat: 31, fiber: 34, glycemicIndex: 1 },
  { id: 'flax-seeds', name: 'Flax Seeds', category: 'Nuts & Seeds', servingSize: '100g', calories: 534, protein: 18, carbs: 29, fat: 42, fiber: 27, glycemicIndex: 35 },
  { id: 'sunflower-seeds', name: 'Sunflower Seeds', category: 'Nuts & Seeds', servingSize: '100g', calories: 584, protein: 21, carbs: 20, fat: 51, fiber: 8.6, glycemicIndex: 35 },
  { id: 'pumpkin-seeds', name: 'Pumpkin Seeds', category: 'Nuts & Seeds', servingSize: '100g', calories: 559, protein: 30, carbs: 11, fat: 49, fiber: 6, glycemicIndex: 25 },
  
  // Indian Foods
  { id: 'roti', name: 'Roti (Chapati)', category: 'Indian Foods', servingSize: '100g', calories: 297, protein: 11, carbs: 51, fat: 5.8, fiber: 7.3, glycemicIndex: 62 },
  { id: 'naan', name: 'Naan', category: 'Indian Foods', servingSize: '100g', calories: 262, protein: 8.7, carbs: 45, fat: 5.2, fiber: 2.2, glycemicIndex: 71 },
  { id: 'dal', name: 'Dal (cooked)', category: 'Indian Foods', servingSize: '100g', calories: 104, protein: 7.6, carbs: 17, fat: 0.8, fiber: 5.5, glycemicIndex: 38 },
  { id: 'paneer', name: 'Paneer', category: 'Indian Foods', servingSize: '100g', calories: 265, protein: 18, carbs: 1.2, fat: 20, fiber: 0, glycemicIndex: 0 },
  { id: 'idli', name: 'Idli', category: 'Indian Foods', servingSize: '100g', calories: 156, protein: 4.4, carbs: 29, fat: 2.2, fiber: 1.2, glycemicIndex: 77 },
  { id: 'dosa', name: 'Dosa', category: 'Indian Foods', servingSize: '100g', calories: 168, protein: 3.9, carbs: 28, fat: 4.3, fiber: 1.8, glycemicIndex: 66 },
  { id: 'samosa', name: 'Samosa', category: 'Indian Foods', servingSize: '100g', calories: 262, protein: 4.8, carbs: 28, fat: 15, fiber: 3.2, glycemicIndex: 45 },
  { id: 'biryani', name: 'Biryani', category: 'Indian Foods', servingSize: '100g', calories: 170, protein: 6.5, carbs: 24, fat: 5.5, fiber: 1.5, glycemicIndex: 58 },
  
  // Beverages
  { id: 'water', name: 'Water', category: 'Beverages', servingSize: '100ml', calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, glycemicIndex: 0 },
  { id: 'green-tea', name: 'Green Tea (unsweetened)', category: 'Beverages', servingSize: '100ml', calories: 1, protein: 0, carbs: 0, fat: 0, fiber: 0, glycemicIndex: 0 },
  { id: 'black-coffee', name: 'Black Coffee', category: 'Beverages', servingSize: '100ml', calories: 2, protein: 0.3, carbs: 0, fat: 0, fiber: 0, glycemicIndex: 0 },
  { id: 'orange-juice', name: 'Orange Juice', category: 'Beverages', servingSize: '100ml', calories: 45, protein: 0.7, carbs: 10, fat: 0.2, fiber: 0.2, glycemicIndex: 50 },
  { id: 'coconut-water', name: 'Coconut Water', category: 'Beverages', servingSize: '100ml', calories: 19, protein: 0.7, carbs: 3.7, fat: 0.2, fiber: 1.1, glycemicIndex: 54 },
  
  // Fats & Oils
  { id: 'olive-oil', name: 'Olive Oil', category: 'Fats & Oils', servingSize: '100g', calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, glycemicIndex: 0 },
  { id: 'coconut-oil', name: 'Coconut Oil', category: 'Fats & Oils', servingSize: '100g', calories: 862, protein: 0, carbs: 0, fat: 100, fiber: 0, glycemicIndex: 0 },
  { id: 'butter', name: 'Butter', category: 'Fats & Oils', servingSize: '100g', calories: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0, glycemicIndex: 0 },
  { id: 'ghee', name: 'Ghee', category: 'Fats & Oils', servingSize: '100g', calories: 876, protein: 0, carbs: 0, fat: 99, fiber: 0, glycemicIndex: 0 },
  { id: 'avocado', name: 'Avocado', category: 'Fats & Oils', servingSize: '100g', calories: 160, protein: 2, carbs: 8.5, fat: 15, fiber: 6.7, glycemicIndex: 15 },
];

export const getFoodById = (id: string): FoodItem | undefined => {
  return foodDatabase.find(food => food.id === id);
};

export const getFoodsByCategory = (category: string): FoodItem[] => {
  return foodDatabase.filter(food => food.category === category);
};

export const searchFoods = (query: string): FoodItem[] => {
  const lowerQuery = query.toLowerCase();
  return foodDatabase.filter(food =>
    food.name.toLowerCase().includes(lowerQuery) ||
    food.category.toLowerCase().includes(lowerQuery)
  );
};

export const foodCategories = [
  'Fruits',
  'Vegetables',
  'Grains',
  'Proteins',
  'Dairy',
  'Legumes',
  'Nuts & Seeds',
  'Indian Foods',
  'Beverages',
  'Fats & Oils'
];
