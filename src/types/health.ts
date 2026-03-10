// Health-related type definitions

export interface HealthCondition {
  id: string;
  name: string;
  category: 'metabolic' | 'cardiovascular' | 'digestive' | 'kidney-liver' | 'endocrine' | 'autoimmune' | 'cancer' | 'mental-health' | 'other';
  description: string;
  symptoms: string[];
  recommendedFoods: string[];
  foodsToAvoid: string[];
  nutritionTips: string[];
  medicationInteractions?: string[];
  lifestyleRecommendations: string[];
}

export interface FoodAllergen {
  id: string;
  name: string;
  category: 'common' | 'additional' | 'regional';
  description: string;
  commonSources: string[];
  hiddenSources: string[];
  crossReactivity: string[];
  symptoms: string[];
  managementTips: string[];
  alternatives: string[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins?: Record<string, number>;
  minerals?: Record<string, number>;
  glycemicIndex?: number;
  allergens?: string[];
}

export interface QuestionnaireSection {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  type: 'radio' | 'checkbox' | 'text' | 'number' | 'textarea';
  options?: string[];
  required: boolean;
}

export interface QuestionnaireResponse {
  questionId: string;
  answer: string | string[] | number;
}

export interface HealthProfile {
  basicInfo: {
    age?: number;
    gender?: string;
    country?: string;
    height?: number;
    weight?: number;
    pregnant?: string;
  };
  healthConditions: string[];
  medications: string[];
  allergies: string[];
  intolerances: string[];
  dietaryHabits: Record<string, string>;
  dietaryPreferences: string[];
  lifestyleFactors: Record<string, string>;
}

export interface CalculatorResult {
  value: number;
  category?: string;
  recommendations: string[];
  details?: Record<string, number>;
}

export interface GameQuestion {
  id: string;
  type: 'match' | 'quiz';
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  category: string;
}
