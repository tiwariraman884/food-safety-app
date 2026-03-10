import { HealthCondition } from '@/types/health';

export const healthConditions: HealthCondition[] = [
  // Metabolic Disorders
  {
    id: 'type-1-diabetes',
    name: 'Type 1 Diabetes',
    category: 'metabolic',
    description: 'An autoimmune condition where the pancreas produces little or no insulin, requiring lifelong insulin therapy and careful blood sugar management.',
    symptoms: ['Excessive thirst', 'Frequent urination', 'Extreme hunger', 'Unexplained weight loss', 'Fatigue', 'Blurred vision'],
    recommendedFoods: ['Whole grains', 'Lean proteins', 'Non-starchy vegetables', 'Legumes', 'Nuts and seeds', 'Low-fat dairy'],
    foodsToAvoid: ['Sugary drinks', 'White bread', 'Pastries', 'Candy', 'Processed snacks', 'High-sugar fruits in excess'],
    nutritionTips: [
      'Count carbohydrates carefully',
      'Eat consistent meals at regular times',
      'Choose low glycemic index foods',
      'Monitor blood sugar before and after meals',
      'Balance carbs with protein and healthy fats'
    ],
    medicationInteractions: ['Insulin timing with meals is critical', 'Alcohol can cause hypoglycemia'],
    lifestyleRecommendations: ['Regular physical activity', 'Stress management', 'Regular blood sugar monitoring', 'Adequate sleep']
  },
  {
    id: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    category: 'metabolic',
    description: 'A chronic condition affecting how the body processes blood sugar, often manageable through diet, exercise, and medication.',
    symptoms: ['Increased thirst', 'Frequent urination', 'Increased hunger', 'Fatigue', 'Slow-healing sores', 'Frequent infections'],
    recommendedFoods: ['Leafy greens', 'Whole grains', 'Fatty fish', 'Beans', 'Nuts', 'Greek yogurt', 'Berries'],
    foodsToAvoid: ['Refined carbs', 'Sugary beverages', 'Trans fats', 'White rice', 'Sweetened breakfast cereals'],
    nutritionTips: [
      'Focus on fiber-rich foods',
      'Practice portion control',
      'Choose complex carbohydrates',
      'Include protein with every meal',
      'Stay hydrated with water'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Weight management', 'Stress reduction', 'Regular health check-ups']
  },
  {
    id: 'obesity',
    name: 'Obesity',
    category: 'metabolic',
    description: 'A complex disease involving excessive body fat that increases the risk of other health problems.',
    symptoms: ['Excess body weight', 'Difficulty with physical activity', 'Shortness of breath', 'Joint pain', 'Sleep apnea'],
    recommendedFoods: ['Vegetables', 'Fruits', 'Whole grains', 'Lean proteins', 'Legumes', 'Low-fat dairy'],
    foodsToAvoid: ['Fast food', 'Sugary drinks', 'Processed snacks', 'High-calorie desserts', 'Fried foods'],
    nutritionTips: [
      'Create a calorie deficit',
      'Eat more vegetables and fruits',
      'Control portion sizes',
      'Avoid liquid calories',
      'Plan meals in advance'
    ],
    lifestyleRecommendations: ['Regular physical activity', 'Behavioral therapy', 'Sleep 7-9 hours', 'Stress management']
  },
  // Cardiovascular Conditions
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    category: 'cardiovascular',
    description: 'A condition where blood pressure in the arteries is persistently elevated, increasing risk of heart disease and stroke.',
    symptoms: ['Often no symptoms', 'Headaches', 'Shortness of breath', 'Nosebleeds', 'Dizziness'],
    recommendedFoods: ['Leafy greens', 'Berries', 'Beets', 'Oats', 'Bananas', 'Fatty fish', 'Garlic', 'Dark chocolate (in moderation)'],
    foodsToAvoid: ['Salt and sodium', 'Processed foods', 'Canned soups', 'Deli meats', 'Pizza', 'Alcohol in excess'],
    nutritionTips: [
      'Follow DASH diet principles',
      'Limit sodium to 1500-2300mg daily',
      'Increase potassium intake',
      'Eat more fruits and vegetables',
      'Choose low-fat dairy products'
    ],
    medicationInteractions: ['Grapefruit can interact with blood pressure medications', 'Limit alcohol consumption'],
    lifestyleRecommendations: ['Regular exercise', 'Weight management', 'Stress reduction', 'Limit alcohol', 'Quit smoking']
  },
  {
    id: 'heart-disease',
    name: 'Heart Disease',
    category: 'cardiovascular',
    description: 'Various conditions affecting the heart, including coronary artery disease, heart rhythm problems, and heart defects.',
    symptoms: ['Chest pain', 'Shortness of breath', 'Fatigue', 'Irregular heartbeat', 'Swelling in legs'],
    recommendedFoods: ['Fatty fish', 'Whole grains', 'Berries', 'Avocados', 'Leafy greens', 'Nuts', 'Olive oil'],
    foodsToAvoid: ['Trans fats', 'Saturated fats', 'Processed meats', 'Sugary foods', 'Excessive salt'],
    nutritionTips: [
      'Follow Mediterranean diet',
      'Limit saturated fat to <7% of calories',
      'Increase omega-3 fatty acids',
      'Eat more fiber',
      'Choose lean proteins'
    ],
    lifestyleRecommendations: ['Regular cardiovascular exercise', 'Maintain healthy weight', 'Manage stress', 'Quit smoking']
  },
  {
    id: 'high-cholesterol',
    name: 'High Cholesterol',
    category: 'cardiovascular',
    description: 'Elevated levels of cholesterol in the blood, increasing risk of heart disease and stroke.',
    symptoms: ['Usually no symptoms', 'Detected through blood tests'],
    recommendedFoods: ['Oats', 'Barley', 'Beans', 'Eggplant', 'Nuts', 'Fatty fish', 'Fruits', 'Soy products'],
    foodsToAvoid: ['Red meat', 'Full-fat dairy', 'Fried foods', 'Baked goods', 'Processed foods'],
    nutritionTips: [
      'Increase soluble fiber intake',
      'Choose healthy fats',
      'Eat more plant sterols',
      'Limit dietary cholesterol',
      'Add omega-3 rich foods'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Weight management', 'Quit smoking', 'Limit alcohol']
  },
  // Digestive Disorders
  {
    id: 'celiac-disease',
    name: 'Celiac Disease',
    category: 'digestive',
    description: 'An autoimmune disorder where gluten consumption damages the small intestine.',
    symptoms: ['Diarrhea', 'Bloating', 'Abdominal pain', 'Fatigue', 'Weight loss', 'Anemia'],
    recommendedFoods: ['Rice', 'Quinoa', 'Corn', 'Potatoes', 'Fruits', 'Vegetables', 'Meat', 'Fish', 'Eggs', 'Gluten-free grains'],
    foodsToAvoid: ['Wheat', 'Barley', 'Rye', 'Most breads', 'Pasta', 'Cereals', 'Beer', 'Cross-contaminated foods'],
    nutritionTips: [
      'Strictly avoid all gluten',
      'Read labels carefully',
      'Prevent cross-contamination',
      'Choose naturally gluten-free foods',
      'Consider vitamin supplements'
    ],
    lifestyleRecommendations: ['Join support groups', 'Regular medical monitoring', 'Educate family and friends']
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome (IBS)',
    category: 'digestive',
    description: 'A common disorder affecting the large intestine, causing cramping, abdominal pain, bloating, gas, and diarrhea or constipation.',
    symptoms: ['Abdominal pain', 'Bloating', 'Gas', 'Diarrhea or constipation', 'Mucus in stool'],
    recommendedFoods: ['Low-FODMAP foods', 'Lean proteins', 'Cooked vegetables', 'Bananas', 'Oats', 'Rice'],
    foodsToAvoid: ['High-FODMAP foods', 'Dairy (if lactose intolerant)', 'Fried foods', 'Caffeine', 'Alcohol', 'Artificial sweeteners'],
    nutritionTips: [
      'Try low-FODMAP diet',
      'Eat smaller, frequent meals',
      'Identify trigger foods',
      'Stay hydrated',
      'Increase fiber gradually'
    ],
    lifestyleRecommendations: ['Stress management', 'Regular exercise', 'Adequate sleep', 'Probiotics may help']
  },
  {
    id: 'gerd',
    name: 'Acid Reflux/GERD',
    category: 'digestive',
    description: 'A digestive disorder where stomach acid frequently flows back into the esophagus, causing irritation.',
    symptoms: ['Heartburn', 'Chest pain', 'Difficulty swallowing', 'Regurgitation', 'Chronic cough'],
    recommendedFoods: ['Oatmeal', 'Ginger', 'Bananas', 'Melons', 'Lean meats', 'Vegetables', 'Whole grains'],
    foodsToAvoid: ['Citrus fruits', 'Tomatoes', 'Chocolate', 'Mint', 'Spicy foods', 'Fried foods', 'Caffeine', 'Alcohol'],
    nutritionTips: [
      'Eat smaller meals',
      'Avoid eating before bedtime',
      'Stay upright after eating',
      'Chew food thoroughly',
      'Avoid trigger foods'
    ],
    lifestyleRecommendations: ['Maintain healthy weight', 'Elevate head while sleeping', 'Quit smoking', 'Wear loose clothing']
  },
  // Kidney and Liver Conditions
  {
    id: 'chronic-kidney-disease',
    name: 'Chronic Kidney Disease',
    category: 'kidney-liver',
    description: 'Progressive loss of kidney function over time, requiring careful dietary management.',
    symptoms: ['Fatigue', 'Swelling', 'Changes in urination', 'Nausea', 'Loss of appetite'],
    recommendedFoods: ['Cauliflower', 'Blueberries', 'Red grapes', 'Egg whites', 'Olive oil', 'Cabbage'],
    foodsToAvoid: ['High-sodium foods', 'High-potassium foods', 'High-phosphorus foods', 'Processed meats', 'Dark sodas'],
    nutritionTips: [
      'Limit protein intake as advised',
      'Control potassium and phosphorus',
      'Restrict sodium',
      'Monitor fluid intake',
      'Work with renal dietitian'
    ],
    lifestyleRecommendations: ['Regular medical monitoring', 'Blood pressure control', 'Diabetes management if applicable']
  },
  {
    id: 'fatty-liver',
    name: 'Fatty Liver Disease',
    category: 'kidney-liver',
    description: 'Accumulation of excess fat in liver cells, which can lead to inflammation and damage.',
    symptoms: ['Often no symptoms', 'Fatigue', 'Upper right abdominal discomfort', 'Enlarged liver'],
    recommendedFoods: ['Vegetables', 'Fruits', 'Whole grains', 'Nuts', 'Fatty fish', 'Olive oil', 'Green tea'],
    foodsToAvoid: ['Alcohol', 'Sugary foods', 'Fried foods', 'White bread', 'Red meat', 'Processed foods'],
    nutritionTips: [
      'Lose weight gradually if overweight',
      'Avoid alcohol completely',
      'Limit added sugars',
      'Choose healthy fats',
      'Increase fiber intake'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Weight management', 'Diabetes control', 'Regular liver function tests']
  },
  // Endocrine Disorders
  {
    id: 'hypothyroidism',
    name: 'Hypothyroidism',
    category: 'endocrine',
    description: 'A condition where the thyroid gland doesn\'t produce enough thyroid hormones.',
    symptoms: ['Fatigue', 'Weight gain', 'Cold sensitivity', 'Dry skin', 'Hair loss', 'Depression'],
    recommendedFoods: ['Iodine-rich foods', 'Selenium-rich foods', 'Zinc-rich foods', 'Lean proteins', 'Fruits', 'Vegetables'],
    foodsToAvoid: ['Excessive soy', 'Raw cruciferous vegetables in large amounts', 'Gluten (if sensitive)', 'Processed foods'],
    nutritionTips: [
      'Ensure adequate iodine intake',
      'Take thyroid medication on empty stomach',
      'Wait 30-60 minutes before eating',
      'Avoid calcium and iron supplements near medication time',
      'Maintain balanced diet'
    ],
    medicationInteractions: ['Calcium, iron, and soy can interfere with thyroid medication absorption'],
    lifestyleRecommendations: ['Regular exercise', 'Stress management', 'Adequate sleep', 'Regular thyroid monitoring']
  },
  {
    id: 'pcos',
    name: 'PCOD/PCOS',
    category: 'endocrine',
    description: 'A hormonal disorder common among women of reproductive age, affecting ovaries and metabolism.',
    symptoms: ['Irregular periods', 'Excess hair growth', 'Acne', 'Weight gain', 'Difficulty getting pregnant'],
    recommendedFoods: ['Whole grains', 'Lean proteins', 'Leafy greens', 'Berries', 'Fatty fish', 'Nuts', 'Anti-inflammatory foods'],
    foodsToAvoid: ['Refined carbs', 'Sugary foods', 'Processed foods', 'Excessive dairy', 'Trans fats'],
    nutritionTips: [
      'Choose low glycemic index foods',
      'Balance macronutrients',
      'Eat anti-inflammatory foods',
      'Control portion sizes',
      'Avoid skipping meals'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Weight management', 'Stress reduction', 'Adequate sleep']
  },
  // Autoimmune Diseases
  {
    id: 'rheumatoid-arthritis',
    name: 'Rheumatoid Arthritis',
    category: 'autoimmune',
    description: 'An autoimmune disease causing chronic inflammation of joints.',
    symptoms: ['Joint pain', 'Swelling', 'Stiffness', 'Fatigue', 'Fever'],
    recommendedFoods: ['Fatty fish', 'Colorful fruits', 'Vegetables', 'Whole grains', 'Beans', 'Nuts', 'Olive oil'],
    foodsToAvoid: ['Processed foods', 'Red meat', 'Fried foods', 'Sugary foods', 'Alcohol', 'Gluten (if sensitive)'],
    nutritionTips: [
      'Follow anti-inflammatory diet',
      'Increase omega-3 fatty acids',
      'Eat antioxidant-rich foods',
      'Maintain healthy weight',
      'Stay hydrated'
    ],
    lifestyleRecommendations: ['Gentle exercise', 'Physical therapy', 'Stress management', 'Adequate rest']
  },
  // Mental Health
  {
    id: 'depression',
    name: 'Depression',
    category: 'mental-health',
    description: 'A mood disorder causing persistent feelings of sadness and loss of interest.',
    symptoms: ['Persistent sadness', 'Loss of interest', 'Fatigue', 'Sleep changes', 'Appetite changes'],
    recommendedFoods: ['Fatty fish', 'Walnuts', 'Leafy greens', 'Berries', 'Whole grains', 'Fermented foods', 'Dark chocolate'],
    foodsToAvoid: ['Excessive caffeine', 'Alcohol', 'Processed foods', 'Sugary foods', 'Trans fats'],
    nutritionTips: [
      'Eat omega-3 rich foods',
      'Maintain regular meal times',
      'Include probiotic foods',
      'Ensure adequate vitamin D',
      'Stay hydrated'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Adequate sleep', 'Social connections', 'Professional therapy', 'Stress management']
  },
  {
    id: 'anxiety',
    name: 'Anxiety Disorders',
    category: 'mental-health',
    description: 'Mental health conditions characterized by excessive worry, fear, or nervousness.',
    symptoms: ['Excessive worry', 'Restlessness', 'Fatigue', 'Difficulty concentrating', 'Sleep problems'],
    recommendedFoods: ['Complex carbs', 'Lean proteins', 'Magnesium-rich foods', 'Chamomile tea', 'Dark chocolate', 'Yogurt'],
    foodsToAvoid: ['Caffeine', 'Alcohol', 'Sugary foods', 'Processed foods', 'Artificial additives'],
    nutritionTips: [
      'Limit caffeine intake',
      'Eat regular balanced meals',
      'Include magnesium-rich foods',
      'Stay hydrated',
      'Avoid blood sugar spikes'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Meditation', 'Deep breathing', 'Adequate sleep', 'Professional support']
  },
  // Other Conditions
  {
    id: 'anemia',
    name: 'Anemia',
    category: 'other',
    description: 'A condition where you lack enough healthy red blood cells to carry adequate oxygen to tissues.',
    symptoms: ['Fatigue', 'Weakness', 'Pale skin', 'Shortness of breath', 'Dizziness', 'Cold hands and feet'],
    recommendedFoods: ['Red meat', 'Liver', 'Spinach', 'Legumes', 'Iron-fortified cereals', 'Vitamin C-rich foods'],
    foodsToAvoid: ['Tea and coffee with meals', 'Calcium-rich foods with iron sources', 'Excessive fiber with iron'],
    nutritionTips: [
      'Increase iron-rich foods',
      'Combine iron with vitamin C',
      'Cook in cast iron cookware',
      'Avoid tea/coffee with meals',
      'Consider iron supplements if prescribed'
    ],
    lifestyleRecommendations: ['Regular blood tests', 'Identify underlying cause', 'Follow medical treatment']
  },
  {
    id: 'osteoporosis',
    name: 'Osteoporosis',
    category: 'other',
    description: 'A condition where bones become weak and brittle, increasing fracture risk.',
    symptoms: ['Often no symptoms until fracture', 'Back pain', 'Loss of height', 'Stooped posture'],
    recommendedFoods: ['Dairy products', 'Leafy greens', 'Fatty fish', 'Fortified foods', 'Almonds', 'Tofu'],
    foodsToAvoid: ['Excessive salt', 'Excessive caffeine', 'Alcohol', 'Soft drinks'],
    nutritionTips: [
      'Ensure adequate calcium (1000-1200mg daily)',
      'Get enough vitamin D',
      'Include protein in diet',
      'Limit sodium intake',
      'Avoid excessive alcohol'
    ],
    lifestyleRecommendations: ['Weight-bearing exercise', 'Strength training', 'Fall prevention', 'Quit smoking']
  },
  {
    id: 'pregnancy',
    name: 'Pregnancy and Lactation',
    category: 'other',
    description: 'Special nutritional needs during pregnancy and breastfeeding to support mother and baby health.',
    symptoms: ['N/A - This is a physiological state'],
    recommendedFoods: ['Folate-rich foods', 'Iron-rich foods', 'Calcium sources', 'Lean proteins', 'Whole grains', 'Fruits', 'Vegetables'],
    foodsToAvoid: ['Raw fish', 'Unpasteurized dairy', 'Deli meats', 'High-mercury fish', 'Alcohol', 'Excessive caffeine'],
    nutritionTips: [
      'Take prenatal vitamins',
      'Increase calorie intake (300-500 extra)',
      'Stay hydrated',
      'Eat frequent small meals',
      'Ensure adequate folate and iron'
    ],
    lifestyleRecommendations: ['Regular prenatal care', 'Moderate exercise', 'Adequate rest', 'Stress management']
  },
  // Additional Health Conditions
  {
    id: 'rheumatoid-arthritis',
    name: 'Rheumatoid Arthritis',
    category: 'autoimmune',
    description: 'An autoimmune disorder that causes inflammation and pain in joints, affecting multiple joints throughout the body.',
    symptoms: ['Joint pain and swelling', 'Stiffness, especially in morning', 'Fatigue', 'Low-grade fever', 'Loss of appetite'],
    recommendedFoods: ['Fatty fish (salmon, mackerel)', 'Olive oil', 'Garlic', 'Ginger', 'Turmeric', 'Berries', 'Leafy greens', 'Nuts'],
    foodsToAvoid: ['Refined carbohydrates', 'Trans fats', 'Corn oil', 'High-sodium foods', 'Processed meats', 'Alcohol'],
    nutritionTips: [
      'Consume omega-3 fatty acids regularly',
      'Include anti-inflammatory spices',
      'Increase antioxidant intake',
      'Avoid foods that trigger inflammation',
      'Maintain healthy weight'
    ],
    lifestyleRecommendations: ['Regular gentle exercise', 'Joint protection techniques', 'Stress management', 'Adequate sleep']
  },
  {
    id: 'depression',
    name: 'Depression',
    category: 'mental-health',
    description: 'A mental health condition characterized by persistent sadness, loss of interest, and low energy levels.',
    symptoms: ['Persistent sadness', 'Loss of interest', 'Sleep disturbances', 'Appetite changes', 'Fatigue', 'Difficulty concentrating'],
    recommendedFoods: ['Fatty fish', 'Dark chocolate', 'Leafy greens', 'Nuts and seeds', 'Whole grains', 'Berries', 'Fermented foods'],
    foodsToAvoid: ['Excess sugar', 'High-fat processed foods', 'Excessive caffeine', 'Alcohol'],
    nutritionTips: [
      'Ensure adequate vitamin D',
      'Include B vitamins for mood regulation',
      'Maintain stable blood sugar levels',
      'Include omega-3 foods',
      'Stay hydrated'
    ],
    lifestyleRecommendations: ['Regular exercise', 'Adequate sleep', 'Social connection', 'Professional mental health support']
  },
  {
    id: 'anxiety-disorder',
    name: 'Anxiety Disorder',
    category: 'mental-health',
    description: 'A mental health condition characterized by persistent worry, tension, and panic symptoms.',
    symptoms: ['Excessive worry', 'Restlessness', 'Muscle tension', 'Sleep disturbance', 'Rapid heartbeat', 'Shortness of breath'],
    recommendedFoods: ['Complex carbohydrates', 'Magnesium-rich foods', 'Herbal teas', 'Fatty fish', 'Dark chocolate', 'Nuts', 'Seeds'],
    foodsToAvoid: ['Excessive caffeine', 'Sugary drinks', 'Alcohol', 'Energy drinks', 'High-salt foods'],
    nutritionTips: [
      'Include magnesium-rich foods',
      'Eat regular balanced meals',
      'Limit stimulants',
      'Include calming herbal teas',
      'Maintain stable blood sugar'
    ],
    lifestyleRecommendations: ['Deep breathing exercises', 'Regular meditation', 'Physical activity', 'Professional mental health support']
  },
  {
    id: 'asthma',
    name: 'Asthma',
    category: 'other',
    description: 'A chronic respiratory condition causing inflammation and narrowing of the airways, resulting in breathing difficulties.',
    symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing', 'Difficulty sleeping due to breathing'],
    recommendedFoods: ['Fruits rich in vitamin C', 'Fatty fish', 'Magnesium-rich foods', 'Onions and garlic', 'Leafy greens', 'Ginger'],
    foodsToAvoid: ['Sulfites (processed foods)', 'High-salt foods', 'Foods causing allergic reactions', 'Processed meats'],
    nutritionTips: [
      'Include antioxidant-rich foods',
      'Ensure adequate magnesium intake',
      'Avoid food triggers',
      'Maintain healthy weight',
      'Stay well-hydrated'
    ],
    lifestyleRecommendations: ['Avoid respiratory triggers', 'Regular check-ups', 'Proper medication use', 'Stress management']
  },
  {
    id: 'migraines',
    name: 'Migraines',
    category: 'other',
    description: 'Intense, often debilitating headaches accompanied by other symptoms like nausea, sensitivity to light, and sound.',
    symptoms: ['Severe headache', 'Sensitivity to light', 'Nausea or vomiting', 'Sensitivity to sound', 'Visual disturbances'],
    recommendedFoods: ['Magnesium-rich foods', 'Riboflavin-rich foods', 'Omega-3 fish', 'Water', 'Ginger', 'Regular balanced meals'],
    foodsToAvoid: ['Foods containing tyramine (aged cheese, cured meats)', 'Additives and preservatives', 'Caffeine (or maintain consistent intake)', 'Alcohol', 'High-sodium foods'],
    nutritionTips: [
      'Stay well-hydrated',
      'Eat regular meals to avoid hunger headaches',
      'Include magnesium supplement if needed',
      'Identify and avoid personal triggers',
      'Maintain consistent sleep schedule'
    ],
    lifestyleRecommendations: ['Stress management', 'Regular exercise', 'Adequate sleep', 'Track migraine patterns']
  },
  {
    id: 'fibromyalgia',
    name: 'Fibromyalgia',
    category: 'other',
    description: 'A chronic condition characterized by widespread musculoskeletal pain, fatigue, and sleep disturbances.',
    symptoms: ['Widespread muscle pain', 'Extreme fatigue', 'Sleep disturbances', 'Cognitive difficulties', 'Mood changes'],
    recommendedFoods: ['Fatty fish', 'Vitamin D-rich foods', 'Antioxidant vegetables', 'Whole grains', 'Nuts and seeds', 'Berries'],
    foodsToAvoid: ['Refined carbohydrates', 'Processed foods', 'MSG', 'Aspartame', 'Excess caffeine', 'Sugary drinks'],
    nutritionTips: [
      'Ensure adequate vitamin D',
      'Include anti-inflammatory foods',
      'Maintain balanced nutrition',
      'Avoid food additives that may trigger symptoms',
      'Stay hydrated'
    ],
    lifestyleRecommendations: ['Gentle exercise (yoga, swimming)', 'Stress management', 'Sleep hygiene', 'Regular medical monitoring']
  },
  {
    id: 'lupus',
    name: 'Systemic Lupus Erythematosus (SLE)',
    category: 'autoimmune',
    description: 'An autoimmune disease where the immune system attacks the body\'s own tissues and organs, causing inflammation.',
    symptoms: ['Butterfly rash on face', 'Joint pain and swelling', 'Fatigue', 'Chest pain', 'Hair loss', 'Fever'],
    recommendedFoods: ['Fatty fish', 'Olive oil', 'Garlic', 'Turmeric', 'Leafy greens', 'Berries', 'Legumes', 'Whole grains'],
    foodsToAvoid: ['Alfalfa sprouts', 'Excessive sun-exposed oils', 'Red meat', 'Trans fats', 'Processed foods'],
    nutritionTips: [
      'Include omega-3 fatty acids',
      'Consume anti-inflammatory foods',
      'Avoid alfalfa sprouts (may trigger flares)',
      'Get adequate sun protection with vitamin D',
      'Maintain balanced diet'
    ],
    lifestyleRecommendations: ['Sun protection', 'Regular exercise', 'Stress management', 'Regular medical check-ups']
  },
  {
    id: 'ulcers',
    name: 'Peptic Ulcers',
    category: 'digestive',
    description: 'Painful sores that develop in the stomach lining or small intestine, often caused by H. pylori bacteria or NSAIDs.',
    symptoms: ['Burning stomach pain', 'Bloating', 'Heartburn', 'Nausea', 'Dark tarry stools', 'Vomiting blood'],
    recommendedFoods: ['Lean proteins', 'Low-fat dairy', 'Whole grains', 'Vegetables', 'Honey', 'Ginger', 'Leafy greens', 'Bananas'],
    foodsToAvoid: ['Spicy foods', 'Citrus fruits', 'Tomato-based products', 'Alcohol', 'Caffeine', 'Fatty foods', 'Chocolate'],
    nutritionTips: [
      'Eat small, frequent meals',
      'Avoid triggers that increase stomach acid',
      'Include foods with probiotic bacteria',
      'Stay hydrated with water',
      'Include foods with healing properties like honey'
    ],
    medicationInteractions: ['Avoid NSAIDs if possible', 'Follow antibiotic regimen if prescribed'],
    lifestyleRecommendations: ['Stress management', 'Avoid alcohol and smoking', 'Eat slowly', 'Get adequate sleep']
  },
  {
    id: 'gallstones',
    name: 'Gallstones and Gallbladder Disease',
    category: 'digestive',
    description: 'Condition where hard deposits form in the gallbladder, potentially causing pain and digestive issues.',
    symptoms: ['Right upper abdominal pain', 'Nausea', 'Vomiting', 'Pain between shoulder blades', 'Back pain'],
    recommendedFoods: ['Lean proteins', 'Low-fat dairy', 'Fruits', 'Vegetables', 'Whole grains', 'Fish', 'Nuts', 'Olive oil'],
    foodsToAvoid: ['High-fat foods', 'Fried foods', 'Fatty meats', 'Whole milk dairy', 'Eggs (in excess)', 'Processed foods'],
    nutritionTips: [
      'Limit fat to 25-35% of daily calories',
      'Eat small frequent meals',
      'Focus on soluble fiber',
      'Stay hydrated',
      'Increase vegetable and fruit intake'
    ],
    lifestyleRecommendations: ['Maintain healthy weight', 'Regular exercise', 'Avoid rapid weight loss', 'Medical follow-up']
  },
  {
    id: 'sleep-apnea',
    name: 'Sleep Apnea',
    category: 'other',
    description: 'A sleep disorder where breathing repeatedly stops and starts during sleep, affecting sleep quality and oxygen levels.',
    symptoms: ['Loud snoring', 'Daytime sleepiness', 'Gasping for air during sleep', 'Morning headaches', 'Difficulty concentrating'],
    recommendedFoods: ['Fatty fish', 'Antioxidant vegetables', 'Whole grains', 'Lean proteins', 'Honey', 'Ginger', 'Turmeric'],
    foodsToAvoid: ['Heavy meals before bed', 'Alcohol', 'Sedatives combined with alcohol', 'Large amounts of dairy before sleep', 'Spicy foods'],
    nutritionTips: [
      'Maintain healthy weight (very important)',
      'Avoid food 3 hours before bedtime',
      'Include anti-inflammatory foods',
      'Limit alcohol',
      'Stay hydrated during day, not before bed'
    ],
    lifestyleRecommendations: ['Weight loss if overweight', 'Sleep position changes', 'Nasal hygiene', 'Avoid sedatives', 'Regular sleep schedule']
  },
  {
    id: 'graves-disease',
    name: 'Graves\' Disease',
    category: 'endocrine',
    description: 'An autoimmune thyroid disease causing excessive thyroid hormone production, leading to hyperthyroidism.',
    symptoms: ['Rapid heartbeat', 'Anxiety', 'Tremor', 'Excessive sweating', 'Goiter', 'Eye protrusion', 'Weight loss'],
    recommendedFoods: ['Selenium-rich foods', 'Whole grains', 'Leafy greens', 'Brazil nuts', 'Legumes', 'Vegetables', 'Lean proteins'],
    foodsToAvoid: ['Excessive iodine sources', 'Seaweed', 'High-sodium foods', 'Stimulants', 'Goitrogenic raw vegetables in excess'],
    nutritionTips: [
      'Include selenium for thyroid health',
      'Limit caffeine and stimulants',
      'Ensure adequate antioxidants',
      'Avoid excessive iodine',
      'Eat regular balanced meals'
    ],
    lifestyleRecommendations: ['Stress management', 'Regular medical check-ups', 'Adequate rest', 'Support group participation']
  },
  {
    id: 'addisons-disease',
    name: 'Addison\'s Disease',
    category: 'endocrine',
    description: 'A rare disorder where the adrenal glands don\'t produce enough cortisol and aldosterone hormones.',
    symptoms: ['Fatigue', 'Weakness', 'Low blood pressure', 'Weight loss', 'Abdominal pain', 'Darkening of skin'],
    recommendedFoods: ['High-quality proteins', 'Complex carbohydrates', 'Adequate salted foods', 'Whole grains', 'Vegetables', 'Fruits', 'Legumes'],
    foodsToAvoid: ['Very restrictive diets', 'Excessive stimulants', 'Highly processed foods', 'Excessive sugar when fasting'],
    nutritionTips: [
      'Consume adequate salt per doctor recommendations',
      'Eat balanced meals regularly',
      'Maintain adequate carbohydrate intake',
      'Stay hydrated',
      'Coordinate meals with medication timing'
    ],
    medicationInteractions: ['Meal timing important with steroid replacement', 'Increased caloric needs with illness'],
    lifestyleRecommendations: ['Regular medical monitoring', 'Medical alert identification', 'Stress management', 'Adequate rest']
  }
];

export const getConditionById = (id: string): HealthCondition | undefined => {
  return healthConditions.find(condition => condition.id === id);
};

export const getConditionsByCategory = (category: string): HealthCondition[] => {
  return healthConditions.filter(condition => condition.category === category);
};

export const searchConditions = (query: string): HealthCondition[] => {
  const lowerQuery = query.toLowerCase();
  return healthConditions.filter(condition =>
    condition.name.toLowerCase().includes(lowerQuery) ||
    condition.description.toLowerCase().includes(lowerQuery)
  );
};
