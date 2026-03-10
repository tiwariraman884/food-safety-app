import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calculator, Activity, Droplet, Dumbbell, PieChart, TrendingDown } from 'lucide-react';
import { foodDatabase, searchFoods } from '@/data/foodDatabase';

export default function CalculatorsPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type') || 'bmi';

  const calculatorFaqs = [
    {
      question: 'How accurate are the nutrition calculator results?',
      answer:
        'These tools provide evidence-based estimates using standard formulas and food database values. Use them as guidance and consult a healthcare professional for clinical decisions.',
    },
    {
      question: 'Which calculator should I use first?',
      answer:
        'Start with BMI and Calorie calculators for baseline targets, then use Meal, Water, and Protein calculators to optimize daily intake.',
    },
    {
      question: 'Can I use these calculators for medical conditions?',
      answer:
        'Yes, they help with planning, but if you have diabetes, hypertension, kidney disease, or other conditions, confirm targets with your doctor or dietitian.',
    },
    {
      question: 'How often should I recalculate my targets?',
      answer:
        'Recalculate every 2-4 weeks or after meaningful changes in weight, activity level, or health goals.',
    },
  ];

  // BMI Calculator State
  const [bmiHeight, setBmiHeight] = useState('');
  const [bmiWeight, setBmiWeight] = useState('');
  const [bmiResult, setBmiResult] = useState<{ value: number; category: string } | null>(null);

  // Calorie Calculator State
  const [calAge, setCalAge] = useState('');
  const [calGender, setCalGender] = useState('');
  const [calWeight, setCalWeight] = useState('');
  const [calHeight, setCalHeight] = useState('');
  const [calActivity, setCalActivity] = useState('');
  const [calGoal, setCalGoal] = useState('');
  const [calResult, setCalResult] = useState<{ bmr: number; tdee: number; target: number } | null>(null);

  // Meal Calculator State
  const [mealSearch, setMealSearch] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<Array<{ food: any; amount: number }>>([]);
  const [mealResult, setMealResult] = useState<any>(null);

  // Water Calculator State
  const [waterWeight, setWaterWeight] = useState('');
  const [waterActivity, setWaterActivity] = useState('');
  const [waterResult, setWaterResult] = useState<number | null>(null);

  // Protein Calculator State
  const [proteinWeight, setProteinWeight] = useState('');
  const [proteinActivity, setProteinActivity] = useState('');
  const [proteinGoal, setProteinGoal] = useState('');
  const [proteinResult, setProteinResult] = useState<number | null>(null);

  const calculateBMI = () => {
    const height = parseFloat(bmiHeight) / 100; // convert cm to m
    const weight = parseFloat(bmiWeight);
    const bmi = weight / (height * height);
    
    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal weight';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';
    
    setBmiResult({ value: parseFloat(bmi.toFixed(1)), category });
  };

  const calculateCalories = () => {
    const weight = parseFloat(calWeight);
    const height = parseFloat(calHeight);
    const age = parseFloat(calAge);
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr = 0;
    if (calGender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Activity multipliers
    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };
    
    const tdee = bmr * (activityMultipliers[calActivity] || 1.2);
    
    // Goal adjustments
    let target = tdee;
    if (calGoal === 'loss') target = tdee - 500;
    else if (calGoal === 'gain') target = tdee + 500;
    
    setCalResult({ bmr: Math.round(bmr), tdee: Math.round(tdee), target: Math.round(target) });
  };

  const calculateMealNutrition = () => {
    const totals = selectedFoods.reduce((acc, entry) => {
      const multiplier = entry.amount / 100;
      return {
        calories: acc.calories + entry.food.calories * multiplier,
        protein: acc.protein + entry.food.protein * multiplier,
        carbs: acc.carbs + entry.food.carbs * multiplier,
        fat: acc.fat + entry.food.fat * multiplier,
        fiber: acc.fiber + entry.food.fiber * multiplier
      };
    }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
    
    setMealResult(totals);
  };

  const calculateWater = () => {
    const weight = parseFloat(waterWeight);
    const activityMultipliers: Record<string, number> = {
      sedentary: 30,
      light: 35,
      moderate: 40,
      active: 45,
      veryActive: 50
    };
    
    const mlPerKg = activityMultipliers[waterActivity] || 30;
    const totalMl = weight * mlPerKg;
    const liters = totalMl / 1000;
    
    setWaterResult(parseFloat(liters.toFixed(1)));
  };

  const calculateProtein = () => {
    const weight = parseFloat(proteinWeight);
    const goalMultipliers: Record<string, number> = {
      sedentary: 0.8,
      maintenance: 1.2,
      muscle: 1.6,
      athletic: 2.0
    };
    
    const gramsPerKg = goalMultipliers[proteinGoal] || 0.8;
    const totalProtein = weight * gramsPerKg;
    
    setProteinResult(Math.round(totalProtein));
  };

  const addFoodToMeal = (foodId: string) => {
    const food = foodDatabase.find(f => f.id === foodId);
    if (food) {
      setSelectedFoods([...selectedFoods, { food, amount: 100 }]);
      setMealSearch('');
    }
  };

  const removeFoodFromMeal = (index: number) => {
    setSelectedFoods(selectedFoods.filter((_, i) => i !== index));
  };

  const updateFoodAmount = (index: number, amount: number) => {
    const updated = [...selectedFoods];
    updated[index].amount = amount;
    setSelectedFoods(updated);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://miaoda-site-img.s3cdn.medo.dev/images/85a8c0b2-ba21-41d0-a84b-89bc2adb1301.jpg"
          alt="Nutrition calculator background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">Nutrition Calculators</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          7 powerful tools to help you track and optimize your nutrition for better health
        </p>
      </div>

      {/* Calculators Tabs */}
      <Tabs defaultValue={typeParam} className="w-full">
        <TabsList className="grid w-full grid-cols-3 xl:grid-cols-7 h-auto gap-2 mb-8">
          <TabsTrigger value="bmi">BMI</TabsTrigger>
          <TabsTrigger value="calorie">Calorie</TabsTrigger>
          <TabsTrigger value="meal">Meal</TabsTrigger>
          <TabsTrigger value="water">Water</TabsTrigger>
          <TabsTrigger value="protein">Protein</TabsTrigger>
          <TabsTrigger value="macro">Macro</TabsTrigger>
          <TabsTrigger value="glycemic">Glycemic</TabsTrigger>
        </TabsList>

        {/* BMI Calculator */}
        <TabsContent value="bmi">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                BMI Calculator
              </CardTitle>
              <CardDescription>
                Calculate your Body Mass Index to assess if you're at a healthy weight
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="bmi-height">Height (cm)</Label>
                  <Input
                    id="bmi-height"
                    type="number"
                    placeholder="170"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bmi-weight">Weight (kg)</Label>
                  <Input
                    id="bmi-weight"
                    type="number"
                    placeholder="70"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={calculateBMI} className="w-full">
                <Calculator className="mr-2 h-4 w-4" />
                Calculate BMI
              </Button>
              {bmiResult && (
                <div className="rounded-lg border border-border bg-muted/30 p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Your BMI</p>
                  <p className="text-4xl font-bold text-primary mb-2">{bmiResult.value}</p>
                  <Badge className={
                    bmiResult.category === 'Normal weight' ? 'bg-success' :
                    bmiResult.category === 'Underweight' ? 'bg-warning' :
                    'bg-destructive'
                  }>
                    {bmiResult.category}
                  </Badge>
                  <div className="mt-4 text-sm text-muted-foreground">
                    <p>BMI Categories:</p>
                    <p>Underweight: &lt; 18.5 | Normal: 18.5-24.9 | Overweight: 25-29.9 | Obese: ≥ 30</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Calorie Calculator */}
        <TabsContent value="calorie">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5" />
                Daily Calorie Needs Calculator
              </CardTitle>
              <CardDescription>
                Calculate your daily calorie requirements based on your goals
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="cal-age">Age</Label>
                  <Input id="cal-age" type="number" placeholder="30" value={calAge} onChange={(e) => setCalAge(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cal-gender">Gender</Label>
                  <Select value={calGender} onValueChange={setCalGender}>
                    <SelectTrigger id="cal-gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cal-weight">Weight (kg)</Label>
                  <Input id="cal-weight" type="number" placeholder="70" value={calWeight} onChange={(e) => setCalWeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cal-height">Height (cm)</Label>
                  <Input id="cal-height" type="number" placeholder="170" value={calHeight} onChange={(e) => setCalHeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cal-activity">Activity Level</Label>
                  <Select value={calActivity} onValueChange={setCalActivity}>
                    <SelectTrigger id="cal-activity">
                      <SelectValue placeholder="Select activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary</SelectItem>
                      <SelectItem value="light">Lightly Active</SelectItem>
                      <SelectItem value="moderate">Moderately Active</SelectItem>
                      <SelectItem value="active">Very Active</SelectItem>
                      <SelectItem value="veryActive">Extremely Active</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cal-goal">Goal</Label>
                  <Select value={calGoal} onValueChange={setCalGoal}>
                    <SelectTrigger id="cal-goal">
                      <SelectValue placeholder="Select goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loss">Weight Loss</SelectItem>
                      <SelectItem value="maintain">Maintain Weight</SelectItem>
                      <SelectItem value="gain">Weight Gain</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={calculateCalories} className="w-full">
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Calories
              </Button>
              {calResult && (
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">BMR</p>
                    <p className="text-2xl font-bold text-primary">{calResult.bmr}</p>
                    <p className="text-xs text-muted-foreground">calories/day</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">TDEE</p>
                    <p className="text-2xl font-bold text-secondary">{calResult.tdee}</p>
                    <p className="text-xs text-muted-foreground">calories/day</p>
                  </div>
                  <div className="rounded-lg border border-border bg-success/10 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Target</p>
                    <p className="text-2xl font-bold text-success">{calResult.target}</p>
                    <p className="text-xs text-muted-foreground">calories/day</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meal Calculator */}
        <TabsContent value="meal">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Meal Nutrition Calculator
              </CardTitle>
              <CardDescription>
                Calculate total nutrition for your meals from our 500+ food database
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Search and Add Foods</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search foods..."
                    value={mealSearch}
                    onChange={(e) => setMealSearch(e.target.value)}
                  />
                </div>
                {mealSearch && (
                  <div className="max-h-40 overflow-y-auto rounded-md border border-border">
                    {searchFoods(mealSearch).slice(0, 10).map((food) => (
                      <button
                        key={food.id}
                        onClick={() => addFoodToMeal(food.id)}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-accent"
                      >
                        {food.name} ({food.category})
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {selectedFoods.length > 0 && (
                <div className="space-y-2">
                  <Label>Selected Foods</Label>
                  {selectedFoods.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 rounded-md border border-border p-2">
                      <span className="flex-1 text-sm">{entry.food.name}</span>
                      <Input
                        type="number"
                        value={entry.amount}
                        onChange={(e) => updateFoodAmount(index, parseFloat(e.target.value))}
                        className="w-20"
                      />
                      <span className="text-sm text-muted-foreground">g</span>
                      <Button variant="ghost" size="sm" onClick={() => removeFoodFromMeal(index)}>×</Button>
                    </div>
                  ))}
                </div>
              )}
              
              <Button onClick={calculateMealNutrition} className="w-full" disabled={selectedFoods.length === 0}>
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Meal Nutrition
              </Button>
              
              {mealResult && (
                <div className="grid gap-4 grid-cols-2 xl:grid-cols-5">
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Calories</p>
                    <p className="text-2xl font-bold">{mealResult.calories.toFixed(0)}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Protein</p>
                    <p className="text-2xl font-bold">{mealResult.protein.toFixed(1)}g</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Carbs</p>
                    <p className="text-2xl font-bold">{mealResult.carbs.toFixed(1)}g</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Fat</p>
                    <p className="text-2xl font-bold">{mealResult.fat.toFixed(1)}g</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Fiber</p>
                    <p className="text-2xl font-bold">{mealResult.fiber.toFixed(1)}g</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Water Calculator */}
        <TabsContent value="water">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplet className="h-5 w-5" />
                Water Intake Calculator
              </CardTitle>
              <CardDescription>
                Calculate your daily water intake needs based on weight and activity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="water-weight">Weight (kg)</Label>
                  <Input id="water-weight" type="number" placeholder="70" value={waterWeight} onChange={(e) => setWaterWeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="water-activity">Activity Level</Label>
                  <Select value={waterActivity} onValueChange={setWaterActivity}>
                    <SelectTrigger id="water-activity">
                      <SelectValue placeholder="Select activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary</SelectItem>
                      <SelectItem value="light">Lightly Active</SelectItem>
                      <SelectItem value="moderate">Moderately Active</SelectItem>
                      <SelectItem value="active">Very Active</SelectItem>
                      <SelectItem value="veryActive">Extremely Active</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={calculateWater} className="w-full">
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Water Intake
              </Button>
              {waterResult && (
                <div className="rounded-lg border border-border bg-muted/30 p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Daily Water Intake</p>
                  <p className="text-4xl font-bold text-primary mb-2">{waterResult} L</p>
                  <p className="text-lg text-muted-foreground">≈ {Math.round(waterResult * 4)} glasses (250ml each)</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Protein Calculator */}
        <TabsContent value="protein">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5" />
                Protein Requirement Calculator
              </CardTitle>
              <CardDescription>
                Calculate your daily protein needs based on your goals
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="protein-weight">Weight (kg)</Label>
                  <Input id="protein-weight" type="number" placeholder="70" value={proteinWeight} onChange={(e) => setProteinWeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="protein-goal">Goal</Label>
                  <Select value={proteinGoal} onValueChange={setProteinGoal}>
                    <SelectTrigger id="protein-goal">
                      <SelectValue placeholder="Select goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (0.8g/kg)</SelectItem>
                      <SelectItem value="maintenance">Maintenance (1.2g/kg)</SelectItem>
                      <SelectItem value="muscle">Muscle Building (1.6g/kg)</SelectItem>
                      <SelectItem value="athletic">Athletic (2.0g/kg)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={calculateProtein} className="w-full">
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Protein Needs
              </Button>
              {proteinResult && (
                <div className="rounded-lg border border-border bg-muted/30 p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Daily Protein Requirement</p>
                  <p className="text-4xl font-bold text-primary mb-2">{proteinResult}g</p>
                  <p className="text-sm text-muted-foreground">per day</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Macro Calculator */}
        <TabsContent value="macro">
          <Card>
            <CardHeader>
              <CardTitle>Macro Calculator</CardTitle>
              <CardDescription>
                Calculate your macronutrient distribution for specific diets (Keto, Low-carb, etc.)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon - Calculate optimal macronutrient ratios for your diet type</p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Glycemic Load Calculator */}
        <TabsContent value="glycemic">
          <Card>
            <CardHeader>
              <CardTitle>Glycemic Load Calculator</CardTitle>
              <CardDescription>
                Calculate the glycemic load of your meals for better blood sugar management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon - Calculate glycemic load and blood sugar impact</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* FAQ Section */}
      <section className="mt-12 xl:mt-16">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold xl:text-4xl">FAQs</h2>
          <p className="mt-2 text-muted-foreground">
            Common questions about using Nutrition Calculators effectively.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {calculatorFaqs.map((faq) => (
            <Card key={faq.question} className="border-border/80 bg-background/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">{faq.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
    </div>
  );
}
