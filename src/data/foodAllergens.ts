import { FoodAllergen } from '@/types/health';

export const foodAllergens: FoodAllergen[] = [
  // Common Allergens
  {
    id: 'milk',
    name: 'Milk and Dairy Products',
    category: 'common',
    description: 'One of the most common food allergies, especially in children. Involves an immune reaction to proteins in cow\'s milk.',
    commonSources: ['Milk', 'Cheese', 'Butter', 'Yogurt', 'Ice cream', 'Cream', 'Whey', 'Casein'],
    hiddenSources: ['Baked goods', 'Chocolate', 'Processed meats', 'Salad dressings', 'Protein powders', 'Margarine', 'Nougat'],
    crossReactivity: ['Goat milk', 'Sheep milk', 'Buffalo milk'],
    symptoms: ['Hives', 'Wheezing', 'Vomiting', 'Diarrhea', 'Anaphylaxis in severe cases'],
    managementTips: [
      'Read all food labels carefully',
      'Look for "dairy-free" or "vegan" labels',
      'Be cautious with restaurant foods',
      'Carry emergency medication if prescribed',
      'Inform others about the allergy'
    ],
    alternatives: ['Soy milk', 'Almond milk', 'Oat milk', 'Coconut milk', 'Rice milk', 'Dairy-free cheese']
  },
  {
    id: 'eggs',
    name: 'Eggs',
    category: 'common',
    description: 'A common allergy in children that often resolves with age. Reactions can occur to egg whites, yolks, or both.',
    commonSources: ['Whole eggs', 'Egg whites', 'Egg yolks', 'Mayonnaise', 'Meringue', 'Custard'],
    hiddenSources: ['Baked goods', 'Pasta', 'Marshmallows', 'Meatballs', 'Breaded foods', 'Salad dressings', 'Vaccines (some)'],
    crossReactivity: ['Chicken meat (rare)', 'Other bird eggs'],
    symptoms: ['Skin reactions', 'Nasal congestion', 'Digestive issues', 'Asthma symptoms', 'Anaphylaxis'],
    managementTips: [
      'Check ingredient lists for egg derivatives',
      'Be cautious with baked goods',
      'Inform vaccine providers about egg allergy',
      'Learn egg-free baking substitutes',
      'Carry epinephrine if prescribed'
    ],
    alternatives: ['Flax eggs', 'Chia eggs', 'Applesauce', 'Banana', 'Commercial egg replacers']
  },
  {
    id: 'peanuts',
    name: 'Peanuts',
    category: 'common',
    description: 'One of the most serious food allergies, often lifelong and can cause severe reactions.',
    commonSources: ['Peanut butter', 'Peanut oil', 'Peanuts', 'Mixed nuts', 'Trail mix', 'Satay sauce'],
    hiddenSources: ['Asian cuisine', 'Baked goods', 'Candy', 'Chili', 'Mole sauce', 'Pet food', 'Cosmetics'],
    crossReactivity: ['Tree nuts (in some cases)', 'Legumes (rare)'],
    symptoms: ['Hives', 'Swelling', 'Difficulty breathing', 'Digestive issues', 'Anaphylaxis'],
    managementTips: [
      'Always carry epinephrine auto-injector',
      'Avoid cross-contamination',
      'Be extremely cautious with restaurant food',
      'Read labels every time',
      'Educate family, friends, and schools'
    ],
    alternatives: ['Sunflower seed butter', 'Soy nut butter', 'Tahini', 'Cookie butter (peanut-free)']
  },
  {
    id: 'tree-nuts',
    name: 'Tree Nuts',
    category: 'common',
    description: 'Includes various nuts from trees, often causing severe and lifelong allergies.',
    commonSources: ['Almonds', 'Cashews', 'Walnuts', 'Pecans', 'Pistachios', 'Hazelnuts', 'Macadamia nuts', 'Brazil nuts'],
    hiddenSources: ['Pesto', 'Nut oils', 'Baked goods', 'Cereals', 'Crackers', 'Ice cream', 'Liqueurs', 'Mortadella'],
    crossReactivity: ['Other tree nuts', 'Peanuts (in some cases)'],
    symptoms: ['Hives', 'Swelling', 'Abdominal pain', 'Vomiting', 'Difficulty breathing', 'Anaphylaxis'],
    managementTips: [
      'Carry epinephrine at all times',
      'Avoid all tree nuts unless specific ones are cleared',
      'Check for cross-contamination warnings',
      'Be cautious with ethnic cuisines',
      'Verify ingredients in personal care products'
    ],
    alternatives: ['Seeds (sunflower, pumpkin)', 'Coconut (usually safe)', 'Soy nuts']
  },
  {
    id: 'soy',
    name: 'Soy and Soy Products',
    category: 'common',
    description: 'Common in children, often outgrown. Soy is widely used in processed foods.',
    commonSources: ['Soybeans', 'Soy milk', 'Tofu', 'Edamame', 'Soy sauce', 'Tempeh', 'Miso'],
    hiddenSources: ['Vegetable oil', 'Protein bars', 'Canned tuna', 'Processed meats', 'Baked goods', 'Infant formula'],
    crossReactivity: ['Other legumes (rare)', 'Peanuts (rare)'],
    symptoms: ['Hives', 'Itching', 'Tingling mouth', 'Digestive issues', 'Respiratory problems'],
    managementTips: [
      'Read labels carefully - soy is in many products',
      'Look for soy lecithin and soy protein',
      'Be cautious with Asian cuisine',
      'Check medications and supplements',
      'Soy oil and soy lecithin may be tolerated'
    ],
    alternatives: ['Coconut aminos', 'Pea protein', 'Rice milk', 'Almond milk']
  },
  {
    id: 'wheat',
    name: 'Wheat and Gluten',
    category: 'common',
    description: 'Different from celiac disease, wheat allergy is an immune response to wheat proteins.',
    commonSources: ['Bread', 'Pasta', 'Cereals', 'Crackers', 'Baked goods', 'Couscous', 'Semolina'],
    hiddenSources: ['Soy sauce', 'Beer', 'Processed meats', 'Salad dressings', 'Soups', 'Candy', 'Ice cream'],
    crossReactivity: ['Other grains (rare)', 'Grass pollens'],
    symptoms: ['Hives', 'Nasal congestion', 'Digestive issues', 'Asthma', 'Anaphylaxis (rare)'],
    managementTips: [
      'Choose gluten-free alternatives',
      'Read labels for wheat derivatives',
      'Be cautious with cross-contamination',
      'Check non-food products (playdough, cosmetics)',
      'Wheat-free doesn\'t always mean gluten-free'
    ],
    alternatives: ['Rice', 'Quinoa', 'Corn', 'Oats (certified gluten-free)', 'Buckwheat', 'Millet']
  },
  {
    id: 'fish',
    name: 'Fish',
    category: 'common',
    description: 'Often lifelong allergy that can be severe. May be specific to certain fish types.',
    commonSources: ['Salmon', 'Tuna', 'Cod', 'Halibut', 'Anchovies', 'Bass', 'Catfish', 'Trout'],
    hiddenSources: ['Caesar salad dressing', 'Worcestershire sauce', 'Fish sauce', 'Surimi', 'Fish oil supplements'],
    crossReactivity: ['Other fish species', 'Shellfish (separate allergy)'],
    symptoms: ['Hives', 'Swelling', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis'],
    managementTips: [
      'Carry epinephrine if prescribed',
      'Avoid seafood restaurants due to cross-contamination',
      'Check supplements for fish oil',
      'Be cautious with Asian and Mediterranean cuisine',
      'Some people react to fish steam/vapors'
    ],
    alternatives: ['Chicken', 'Beef', 'Pork', 'Plant-based proteins', 'Algae-based omega-3']
  },
  {
    id: 'shellfish',
    name: 'Shellfish',
    category: 'common',
    description: 'One of the most common adult food allergies, often severe and lifelong.',
    commonSources: ['Shrimp', 'Crab', 'Lobster', 'Clams', 'Oysters', 'Mussels', 'Scallops', 'Squid'],
    hiddenSources: ['Fish stock', 'Bouillabaisse', 'Paella', 'Surimi', 'Glucosamine supplements'],
    crossReactivity: ['Other shellfish', 'Dust mites', 'Cockroaches'],
    symptoms: ['Hives', 'Swelling', 'Digestive issues', 'Dizziness', 'Anaphylaxis'],
    managementTips: [
      'Always carry epinephrine',
      'Avoid seafood restaurants',
      'Be cautious with Asian cuisine',
      'Check supplements (glucosamine)',
      'Avoid areas where shellfish are being cooked'
    ],
    alternatives: ['Fish (if not allergic)', 'Poultry', 'Meat', 'Plant-based seafood alternatives']
  },
  // Additional Allergens
  {
    id: 'sesame',
    name: 'Sesame Seeds',
    category: 'additional',
    description: 'Increasingly recognized as a major allergen, can cause severe reactions.',
    commonSources: ['Tahini', 'Hummus', 'Sesame oil', 'Sesame seeds', 'Halvah', 'Baba ganoush'],
    hiddenSources: ['Bread', 'Crackers', 'Cereals', 'Protein bars', 'Sauces', 'Dressings', 'Cosmetics'],
    crossReactivity: ['Other seeds', 'Tree nuts (rare)'],
    symptoms: ['Hives', 'Swelling', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis'],
    managementTips: [
      'Check labels carefully',
      'Be cautious with Middle Eastern and Asian cuisine',
      'Look for sesame in ingredient lists',
      'Avoid cross-contamination in bakeries',
      'Check personal care products'
    ],
    alternatives: ['Sunflower seed butter', 'Pumpkin seed butter', 'Olive oil']
  },
  {
    id: 'mustard',
    name: 'Mustard',
    category: 'additional',
    description: 'Common in Europe, can cause reactions from mild to severe.',
    commonSources: ['Mustard seeds', 'Mustard powder', 'Prepared mustard', 'Mustard oil'],
    hiddenSources: ['Salad dressings', 'Sauces', 'Marinades', 'Pickles', 'Curry powder', 'Mayonnaise'],
    crossReactivity: ['Other cruciferous vegetables (rare)'],
    symptoms: ['Hives', 'Swelling', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis'],
    managementTips: [
      'Read condiment labels carefully',
      'Be cautious with prepared foods',
      'Check spice blends',
      'Inform restaurants about allergy',
      'Carry emergency medication'
    ],
    alternatives: ['Horseradish', 'Wasabi (if tolerated)', 'Other condiments']
  },
  {
    id: 'sulfites',
    name: 'Sulfites',
    category: 'additional',
    description: 'Food preservatives that can trigger reactions, especially in people with asthma.',
    commonSources: ['Wine', 'Dried fruits', 'Pickled foods', 'Shrimp', 'Processed potatoes'],
    hiddenSources: ['Medications', 'Fruit juices', 'Jams', 'Vinegar', 'Baked goods', 'Condiments'],
    crossReactivity: ['None specific'],
    symptoms: ['Wheezing', 'Chest tightness', 'Hives', 'Digestive issues', 'Anaphylaxis (rare)'],
    managementTips: [
      'Look for sulfite-free labels',
      'Avoid dried fruits unless sulfite-free',
      'Check wine labels',
      'Be cautious with processed foods',
      'Inform healthcare providers'
    ],
    alternatives: ['Fresh fruits', 'Sulfite-free wines', 'Fresh vegetables']
  },
  {
    id: 'corn',
    name: 'Corn',
    category: 'additional',
    description: 'Can be challenging to avoid as corn derivatives are in many processed foods.',
    commonSources: ['Corn', 'Cornmeal', 'Corn syrup', 'Cornstarch', 'Popcorn', 'Corn oil'],
    hiddenSources: ['Baking powder', 'Vanilla extract', 'Powdered sugar', 'Medications', 'Adhesives', 'Paper products'],
    crossReactivity: ['Grass pollens'],
    symptoms: ['Hives', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis (rare)'],
    managementTips: [
      'Read labels extensively',
      'Learn corn derivative names',
      'Be cautious with processed foods',
      'Check medications and supplements',
      'Consider whole food diet'
    ],
    alternatives: ['Potato starch', 'Tapioca starch', 'Arrowroot', 'Rice']
  },
  // Regional Allergens (India-specific)
  {
    id: 'chickpeas-lentils',
    name: 'Chickpeas and Lentils',
    category: 'regional',
    description: 'Important protein sources in Indian cuisine, but can cause allergies in some individuals.',
    commonSources: ['Chickpeas', 'Lentils', 'Dal', 'Hummus', 'Falafel', 'Besan (chickpea flour)'],
    hiddenSources: ['Indian sweets', 'Pakoras', 'Dhokla', 'Protein powders', 'Gluten-free products'],
    crossReactivity: ['Other legumes', 'Peanuts', 'Soy'],
    symptoms: ['Hives', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis'],
    managementTips: [
      'Be cautious with Indian cuisine',
      'Check ingredient lists for besan',
      'Avoid cross-contamination',
      'Inform restaurants about allergy',
      'Look for alternative protein sources'
    ],
    alternatives: ['Rice', 'Quinoa', 'Meat', 'Fish', 'Eggs']
  },
  {
    id: 'coconut',
    name: 'Coconut',
    category: 'regional',
    description: 'Widely used in South Indian and coastal cuisines, can cause allergic reactions.',
    commonSources: ['Coconut milk', 'Coconut oil', 'Shredded coconut', 'Coconut water', 'Coconut flour'],
    hiddenSources: ['Curries', 'Desserts', 'Cosmetics', 'Soaps', 'Hair products'],
    crossReactivity: ['Tree nuts (rare - coconut is technically a fruit)'],
    symptoms: ['Hives', 'Digestive issues', 'Respiratory problems', 'Anaphylaxis (rare)'],
    managementTips: [
      'Be cautious with South Indian cuisine',
      'Check personal care products',
      'Read labels for coconut derivatives',
      'Inform restaurants',
      'Carry emergency medication if needed'
    ],
    alternatives: ['Almond milk', 'Olive oil', 'Other plant-based milks']
  },
  {
    id: 'spices',
    name: 'Spices (Cumin, Coriander, Turmeric)',
    category: 'regional',
    description: 'Essential in Indian cooking, but can trigger allergic reactions in sensitive individuals.',
    commonSources: ['Cumin', 'Coriander', 'Turmeric', 'Curry powder', 'Garam masala', 'Spice blends'],
    hiddenSources: ['Prepared foods', 'Sauces', 'Marinades', 'Supplements', 'Cosmetics'],
    crossReactivity: ['Other spices in same family', 'Pollens'],
    symptoms: ['Skin reactions', 'Respiratory issues', 'Digestive problems', 'Contact dermatitis'],
    managementTips: [
      'Identify specific spice triggers',
      'Cook with alternative seasonings',
      'Be cautious with restaurant food',
      'Check supplement ingredients',
      'Test new spices carefully'
    ],
    alternatives: ['Herbs', 'Garlic', 'Ginger', 'Salt', 'Pepper']
  },
  {
    id: 'nightshades',
    name: 'Nightshades (Tomatoes, Potatoes, Peppers, Eggplant)',
    category: 'additional',
    description: 'A family of plants that can cause sensitivity or allergic reactions in some people.',
    commonSources: ['Tomatoes', 'Potatoes', 'Bell peppers', 'Chili peppers', 'Eggplant', 'Paprika'],
    hiddenSources: ['Sauces', 'Soups', 'Spice blends', 'Processed foods', 'Medications'],
    crossReactivity: ['Latex', 'Grass pollens'],
    symptoms: ['Joint pain', 'Digestive issues', 'Skin reactions', 'Inflammation'],
    managementTips: [
      'Eliminate nightshades to test sensitivity',
      'Keep food diary',
      'Read labels for hidden sources',
      'Be cautious with ethnic cuisines',
      'Consider anti-inflammatory diet'
    ],
    alternatives: ['Sweet potatoes', 'Cauliflower', 'Zucchini', 'Carrots', 'Beets']
  }
];

export const getAllergenById = (id: string): FoodAllergen | undefined => {
  return foodAllergens.find(allergen => allergen.id === id);
};

export const getAllergensByCategory = (category: string): FoodAllergen[] => {
  return foodAllergens.filter(allergen => allergen.category === category);
};

export const searchAllergens = (query: string): FoodAllergen[] => {
  const lowerQuery = query.toLowerCase();
  return foodAllergens.filter(allergen =>
    allergen.name.toLowerCase().includes(lowerQuery) ||
    allergen.description.toLowerCase().includes(lowerQuery)
  );
};
