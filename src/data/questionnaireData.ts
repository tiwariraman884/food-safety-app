import { QuestionnaireSection } from '@/types/health';

export const questionnaireData: QuestionnaireSection[] = [
  {
    id: 'basic-info',
    title: 'Basic Information',
    questions: [
      { id: 'age', text: 'What is your age?', type: 'number', required: true },
      { id: 'gender', text: 'What is your gender?', type: 'radio', options: ['Male', 'Female', 'Other', 'Prefer not to say'], required: true },
      { id: 'country', text: 'What is your country of residence?', type: 'radio', options: ['India', 'USA', 'UK', 'Canada', 'Australia', 'UAE', 'Other'], required: true },
      { id: 'height', text: 'What is your height? (in cm)', type: 'number', required: true },
      { id: 'weight', text: 'What is your current weight? (in kg)', type: 'number', required: true },
      { id: 'pregnant', text: 'Are you pregnant or lactating?', type: 'radio', options: ['Yes - Pregnant', 'Yes - Lactating', 'No', 'Not Applicable'], required: true }
    ]
  },
  {
    id: 'health-conditions',
    title: 'Health Conditions',
    questions: [
      {
        id: 'conditions',
        text: 'Do you have any diagnosed health conditions? (Select all that apply)',
        type: 'checkbox',
        options: [
          'Type 1 Diabetes',
          'Type 2 Diabetes',
          'Gestational Diabetes',
          'Prediabetes',
          'Hypertension',
          'Hypotension',
          'Heart Disease',
          'High Cholesterol',
          'Celiac Disease',
          'IBS',
          'Crohn\'s Disease',
          'GERD/Acid Reflux',
          'Chronic Kidney Disease',
          'Fatty Liver Disease',
          'Hypothyroidism',
          'Hyperthyroidism',
          'PCOD/PCOS',
          'Rheumatoid Arthritis',
          'Lupus',
          'Depression',
          'Anxiety',
          'Anemia',
          'Osteoporosis',
          'Obesity',
          'None'
        ],
        required: true
      },
      { id: 'medications', text: 'Are you currently taking any medications?', type: 'radio', options: ['Yes', 'No'], required: true },
      { id: 'medication-names', text: 'If yes, please list your medications:', type: 'textarea', required: false },
      {
        id: 'allergies',
        text: 'Do you have any food allergies? (Select all that apply)',
        type: 'checkbox',
        options: [
          'Milk/Dairy',
          'Eggs',
          'Peanuts',
          'Tree Nuts',
          'Soy',
          'Wheat/Gluten',
          'Fish',
          'Shellfish',
          'Sesame',
          'Mustard',
          'Corn',
          'Chickpeas/Lentils',
          'Coconut',
          'Spices',
          'None'
        ],
        required: true
      },
      {
        id: 'intolerances',
        text: 'Do you have any food intolerances? (Select all that apply)',
        type: 'checkbox',
        options: ['Lactose', 'Gluten', 'Fructose', 'Histamine', 'None'],
        required: true
      },
      { id: 'recent-surgery', text: 'Have you had any recent surgeries or medical procedures?', type: 'radio', options: ['Yes', 'No'], required: true },
      { id: 'surgery-details', text: 'If yes, please provide details:', type: 'textarea', required: false }
    ]
  },
  {
    id: 'dietary-habits',
    title: 'Dietary Habits',
    questions: [
      { id: 'meals-per-day', text: 'How many meals do you eat per day?', type: 'radio', options: ['1-2', '3', '4-5', '6 or more'], required: true },
      { id: 'fruit-frequency', text: 'How often do you consume fruits?', type: 'radio', options: ['Daily', '4-6 times per week', '2-3 times per week', 'Once a week', 'Rarely'], required: true },
      { id: 'vegetable-frequency', text: 'How often do you consume vegetables?', type: 'radio', options: ['Daily', '4-6 times per week', '2-3 times per week', 'Once a week', 'Rarely'], required: true },
      { id: 'processed-food', text: 'How often do you eat processed or packaged foods?', type: 'radio', options: ['Daily', '4-6 times per week', '2-3 times per week', 'Once a week', 'Rarely'], required: true },
      { id: 'read-labels', text: 'Do you read food labels before purchasing?', type: 'radio', options: ['Always', 'Often', 'Sometimes', 'Rarely', 'Never'], required: true },
      { id: 'water-intake', text: 'How much water do you drink daily?', type: 'radio', options: ['Less than 4 glasses', '4-6 glasses', '7-8 glasses', '9-10 glasses', 'More than 10 glasses'], required: true },
      { id: 'sugary-beverages', text: 'How often do you consume sugary beverages?', type: 'radio', options: ['Daily', '4-6 times per week', '2-3 times per week', 'Once a week', 'Rarely', 'Never'], required: true },
      { id: 'eating-out', text: 'How often do you eat out or order takeaway?', type: 'radio', options: ['Daily', '4-6 times per week', '2-3 times per week', 'Once a week', 'Rarely', 'Never'], required: true }
    ]
  },
  {
    id: 'dietary-preferences',
    title: 'Dietary Preferences and Restrictions',
    questions: [
      {
        id: 'diet-type',
        text: 'Do you follow any specific diet? (Select all that apply)',
        type: 'checkbox',
        options: [
          'Vegetarian',
          'Vegan',
          'Pescatarian',
          'Gluten-free',
          'Dairy-free',
          'Low-carb',
          'Keto',
          'Paleo',
          'Mediterranean',
          'DASH',
          'No specific diet'
        ],
        required: true
      },
      { id: 'cultural-restrictions', text: 'Are there any foods you avoid for religious or cultural reasons?', type: 'textarea', required: false },
      {
        id: 'dietary-goals',
        text: 'What are your main dietary goals? (Select all that apply)',
        type: 'checkbox',
        options: [
          'Weight loss',
          'Weight gain',
          'Muscle building',
          'Disease management',
          'Better energy',
          'Improved digestion',
          'General wellness',
          'Athletic performance'
        ],
        required: true
      }
    ]
  },
  {
    id: 'lifestyle-factors',
    title: 'Lifestyle Factors',
    questions: [
      { id: 'activity-level', text: 'What is your activity level?', type: 'radio', options: ['Sedentary', 'Lightly active', 'Moderately active', 'Very active', 'Extremely active'], required: true },
      { id: 'smoking', text: 'Do you smoke?', type: 'radio', options: ['Yes - Daily', 'Yes - Occasionally', 'Former smoker', 'Never'], required: true },
      { id: 'alcohol', text: 'Do you consume alcohol?', type: 'radio', options: ['Never', 'Occasionally', '1-2 times per week', '3-4 times per week', 'Daily'], required: true }
    ]
  }
];
