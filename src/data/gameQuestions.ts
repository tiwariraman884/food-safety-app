import { GameQuestion } from '@/types/health';

export const gameQuestions: GameQuestion[] = [
  // Fruits and Vitamins
  {
    id: 'q1',
    type: 'match',
    question: 'Which vitamin is oranges rich in?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
    correctAnswer: 'Vitamin C',
    explanation: 'Oranges are an excellent source of Vitamin C, which supports immune function and skin health.',
    category: 'Fruits and Vitamins'
  },
  {
    id: 'q2',
    type: 'match',
    question: 'Which fruit is known for high potassium content?',
    options: ['Apple', 'Banana', 'Grape', 'Strawberry'],
    correctAnswer: 'Banana',
    explanation: 'Bananas are rich in potassium, which helps regulate blood pressure and supports heart health.',
    category: 'Fruits and Vitamins'
  },
  {
    id: 'q3',
    type: 'match',
    question: 'Which berry is highest in antioxidants?',
    options: ['Strawberry', 'Blueberry', 'Raspberry', 'Blackberry'],
    correctAnswer: 'Blueberry',
    explanation: 'Blueberries contain the highest levels of antioxidants among common berries, protecting cells from damage.',
    category: 'Fruits and Vitamins'
  },
  
  // Vegetables and Minerals
  {
    id: 'q4',
    type: 'match',
    question: 'Which vegetable is richest in iron?',
    options: ['Carrot', 'Spinach', 'Cucumber', 'Lettuce'],
    correctAnswer: 'Spinach',
    explanation: 'Spinach is an excellent source of iron, essential for red blood cell production and oxygen transport.',
    category: 'Vegetables and Minerals'
  },
  {
    id: 'q5',
    type: 'match',
    question: 'Which vegetable is best for eye health?',
    options: ['Potato', 'Carrot', 'Onion', 'Cabbage'],
    correctAnswer: 'Carrot',
    explanation: 'Carrots are rich in beta-carotene (Vitamin A), crucial for maintaining good vision and eye health.',
    category: 'Vegetables and Minerals'
  },
  {
    id: 'q6',
    type: 'match',
    question: 'Which vegetable is highest in calcium?',
    options: ['Tomato', 'Broccoli', 'Pepper', 'Cucumber'],
    correctAnswer: 'Broccoli',
    explanation: 'Broccoli is a great plant-based source of calcium, important for bone health.',
    category: 'Vegetables and Minerals'
  },
  
  // Protein Sources
  {
    id: 'q7',
    type: 'match',
    question: 'Which food has the highest protein content per 100g?',
    options: ['Chicken breast', 'Salmon', 'Eggs', 'Tofu'],
    correctAnswer: 'Chicken breast',
    explanation: 'Chicken breast contains about 31g of protein per 100g, making it one of the leanest protein sources.',
    category: 'Protein Sources'
  },
  {
    id: 'q8',
    type: 'match',
    question: 'Which is the best plant-based complete protein?',
    options: ['Rice', 'Quinoa', 'Wheat', 'Corn'],
    correctAnswer: 'Quinoa',
    explanation: 'Quinoa contains all nine essential amino acids, making it a complete protein source.',
    category: 'Protein Sources'
  },
  {
    id: 'q9',
    type: 'match',
    question: 'Which fish is richest in omega-3 fatty acids?',
    options: ['Tuna', 'Salmon', 'Cod', 'Tilapia'],
    correctAnswer: 'Salmon',
    explanation: 'Salmon is exceptionally high in omega-3 fatty acids, which support heart and brain health.',
    category: 'Protein Sources'
  },
  
  // Healthy vs Unhealthy
  {
    id: 'q10',
    type: 'quiz',
    question: 'Which cooking oil is healthiest for heart health?',
    options: ['Coconut oil', 'Olive oil', 'Palm oil', 'Butter'],
    correctAnswer: 'Olive oil',
    explanation: 'Olive oil, especially extra virgin, is rich in monounsaturated fats and antioxidants, excellent for heart health.',
    category: 'Healthy vs Unhealthy'
  },
  {
    id: 'q11',
    type: 'quiz',
    question: 'Which type of rice is healthier?',
    options: ['White rice', 'Brown rice', 'Instant rice', 'Sticky rice'],
    correctAnswer: 'Brown rice',
    explanation: 'Brown rice retains the bran and germ, providing more fiber, vitamins, and minerals than white rice.',
    category: 'Healthy vs Unhealthy'
  },
  {
    id: 'q12',
    type: 'quiz',
    question: 'Which snack is healthiest?',
    options: ['Potato chips', 'Candy bar', 'Almonds', 'Cookies'],
    correctAnswer: 'Almonds',
    explanation: 'Almonds provide healthy fats, protein, fiber, and essential nutrients without added sugars or unhealthy fats.',
    category: 'Healthy vs Unhealthy'
  },
  
  // Food Allergen Identification
  {
    id: 'q13',
    type: 'quiz',
    question: 'Which food is a common allergen?',
    options: ['Rice', 'Peanuts', 'Lettuce', 'Cucumber'],
    correctAnswer: 'Peanuts',
    explanation: 'Peanuts are one of the most common and serious food allergens, often causing severe reactions.',
    category: 'Food Allergen Identification'
  },
  {
    id: 'q14',
    type: 'quiz',
    question: 'People with celiac disease must avoid:',
    options: ['Lactose', 'Gluten', 'Fructose', 'Sucrose'],
    correctAnswer: 'Gluten',
    explanation: 'Celiac disease is an autoimmune condition triggered by gluten, found in wheat, barley, and rye.',
    category: 'Food Allergen Identification'
  },
  {
    id: 'q15',
    type: 'quiz',
    question: 'Which food contains lactose?',
    options: ['Almond milk', 'Soy milk', 'Cow milk', 'Coconut milk'],
    correctAnswer: 'Cow milk',
    explanation: 'Lactose is the natural sugar found in cow\'s milk and other dairy products.',
    category: 'Food Allergen Identification'
  },
  
  // Foods for Specific Health Conditions
  {
    id: 'q16',
    type: 'match',
    question: 'Which food should diabetics limit?',
    options: ['Leafy greens', 'Sugary drinks', 'Lean protein', 'Nuts'],
    correctAnswer: 'Sugary drinks',
    explanation: 'Sugary drinks cause rapid blood sugar spikes and should be limited by people with diabetes.',
    category: 'Foods for Health Conditions'
  },
  {
    id: 'q17',
    type: 'match',
    question: 'Which food is best for lowering blood pressure?',
    options: ['Salty snacks', 'Leafy greens', 'Fried foods', 'Processed meats'],
    correctAnswer: 'Leafy greens',
    explanation: 'Leafy greens are rich in potassium and nitrates, which help lower blood pressure naturally.',
    category: 'Foods for Health Conditions'
  },
  {
    id: 'q18',
    type: 'match',
    question: 'Which food is recommended for anemia?',
    options: ['White bread', 'Spinach', 'Candy', 'Soda'],
    correctAnswer: 'Spinach',
    explanation: 'Spinach is rich in iron, essential for treating and preventing anemia.',
    category: 'Foods for Health Conditions'
  },
  {
    id: 'q19',
    type: 'match',
    question: 'Which food helps strengthen bones?',
    options: ['Soda', 'Dairy products', 'Candy', 'Chips'],
    correctAnswer: 'Dairy products',
    explanation: 'Dairy products are rich in calcium and vitamin D, essential for strong bones.',
    category: 'Foods for Health Conditions'
  },
  {
    id: 'q20',
    type: 'match',
    question: 'Which food is best for heart health?',
    options: ['Fried chicken', 'Fatty fish', 'Donuts', 'Bacon'],
    correctAnswer: 'Fatty fish',
    explanation: 'Fatty fish like salmon are rich in omega-3 fatty acids, which protect heart health.',
    category: 'Foods for Health Conditions'
  },
  
  // Superfoods and Benefits
  {
    id: 'q21',
    type: 'quiz',
    question: 'Which is considered a superfood for brain health?',
    options: ['Walnuts', 'Candy', 'White bread', 'Soda'],
    correctAnswer: 'Walnuts',
    explanation: 'Walnuts are rich in omega-3 fatty acids and antioxidants, supporting brain function and memory.',
    category: 'Superfoods and Benefits'
  },
  {
    id: 'q22',
    type: 'quiz',
    question: 'Which seed is highest in omega-3?',
    options: ['Sunflower seeds', 'Chia seeds', 'Pumpkin seeds', 'Sesame seeds'],
    correctAnswer: 'Chia seeds',
    explanation: 'Chia seeds are one of the richest plant sources of omega-3 fatty acids.',
    category: 'Superfoods and Benefits'
  },
  {
    id: 'q23',
    type: 'quiz',
    question: 'Which food is best for gut health?',
    options: ['Processed cheese', 'Yogurt with probiotics', 'Candy', 'Fried foods'],
    correctAnswer: 'Yogurt with probiotics',
    explanation: 'Probiotic yogurt contains beneficial bacteria that support digestive health.',
    category: 'Superfoods and Benefits'
  },
  {
    id: 'q24',
    type: 'quiz',
    question: 'Which spice has anti-inflammatory properties?',
    options: ['Salt', 'Turmeric', 'Sugar', 'MSG'],
    correctAnswer: 'Turmeric',
    explanation: 'Turmeric contains curcumin, a powerful anti-inflammatory compound.',
    category: 'Superfoods and Benefits'
  },
  
  // Cultural Foods and Nutrition
  {
    id: 'q25',
    type: 'match',
    question: 'Which Indian food is highest in protein?',
    options: ['White rice', 'Dal (lentils)', 'Naan', 'Samosa'],
    correctAnswer: 'Dal (lentils)',
    explanation: 'Dal is an excellent source of plant-based protein and is a staple in Indian cuisine.',
    category: 'Cultural Foods'
  },
  {
    id: 'q26',
    type: 'match',
    question: 'Which is healthier: Roti or Naan?',
    options: ['Roti', 'Naan', 'Both equal', 'Neither'],
    correctAnswer: 'Roti',
    explanation: 'Roti is typically made with whole wheat and no added fats, making it healthier than naan.',
    category: 'Cultural Foods'
  },
  {
    id: 'q27',
    type: 'quiz',
    question: 'Which Indian spice aids digestion?',
    options: ['Cumin', 'Food coloring', 'Salt', 'Sugar'],
    correctAnswer: 'Cumin',
    explanation: 'Cumin has been traditionally used to aid digestion and reduce bloating.',
    category: 'Cultural Foods'
  },
  
  // Glycemic Index
  {
    id: 'q28',
    type: 'quiz',
    question: 'Which food has the lowest glycemic index?',
    options: ['White bread', 'Lentils', 'Watermelon', 'Potato'],
    correctAnswer: 'Lentils',
    explanation: 'Lentils have a low glycemic index (32), causing a gradual rise in blood sugar.',
    category: 'Glycemic Index'
  },
  {
    id: 'q29',
    type: 'quiz',
    question: 'Which grain is better for blood sugar control?',
    options: ['White rice', 'Brown rice', 'Instant rice', 'Rice cakes'],
    correctAnswer: 'Brown rice',
    explanation: 'Brown rice has a lower glycemic index than white rice, better for blood sugar control.',
    category: 'Glycemic Index'
  },
  {
    id: 'q30',
    type: 'quiz',
    question: 'Which fruit has the lowest glycemic index?',
    options: ['Watermelon', 'Banana', 'Apple', 'Pineapple'],
    correctAnswer: 'Apple',
    explanation: 'Apples have a low glycemic index (36) due to their fiber content.',
    category: 'Glycemic Index'
  }
];

export const getQuestionsByCategory = (category: string): GameQuestion[] => {
  return gameQuestions.filter(q => q.category === category);
};

export const getRandomQuestions = (count: number): GameQuestion[] => {
  const shuffled = [...gameQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const gameCategories = [
  'Fruits and Vitamins',
  'Vegetables and Minerals',
  'Protein Sources',
  'Healthy vs Unhealthy',
  'Food Allergen Identification',
  'Foods for Health Conditions',
  'Superfoods and Benefits',
  'Cultural Foods',
  'Glycemic Index'
];
