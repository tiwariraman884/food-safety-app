import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, CheckCircle, XCircle, Lightbulb, Pill, Activity, AlertTriangle } from 'lucide-react';
import { getConditionById } from '@/data/healthConditions';

export default function HealthConditionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const condition = id ? getConditionById(id) : undefined;

  if (!condition) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="mb-4 text-2xl font-bold">Health Condition Not Found</h1>
        <p className="mb-6 text-muted-foreground">The health condition you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/health-conditions')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Health Conditions
        </Button>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      metabolic: 'bg-primary/10 text-primary',
      cardiovascular: 'bg-destructive/10 text-destructive',
      digestive: 'bg-warning/10 text-warning',
      'kidney-liver': 'bg-secondary/10 text-secondary',
      endocrine: 'bg-info/10 text-info',
      autoimmune: 'bg-chart-4/10 text-chart-4',
      'mental-health': 'bg-chart-5/10 text-chart-5',
      other: 'bg-muted text-muted-foreground'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => navigate('/health-conditions')} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Health Conditions
      </Button>

      {/* Header */}
      <div className="mb-8">
        <Badge className={`mb-4 ${getCategoryColor(condition.category)}`}>
          {condition.category.replace('-', ' ')}
        </Badge>
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">{condition.name}</h1>
        <p className="text-lg text-muted-foreground">{condition.description}</p>
      </div>

      {/* Medical Disclaimer */}
      <Alert className="mb-8 border-warning bg-warning/10">
        <AlertTriangle className="h-4 w-4 text-warning" />
        <AlertDescription className="text-sm">
          <strong>Medical Disclaimer:</strong> This information is for educational purposes only and should not replace professional medical advice. Always consult your healthcare provider for personalized guidance.
        </AlertDescription>
      </Alert>

      <div className="grid gap-8 xl:grid-cols-3">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-8">
          {/* Symptoms */}
          {condition.symptoms.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Common Symptoms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {condition.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                      <span className="text-sm">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Recommended Foods */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                Recommended Foods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {condition.recommendedFoods.map((food, index) => (
                  <Badge key={index} variant="secondary" className="bg-success/10 text-success">
                    {food}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Foods to Avoid */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-destructive" />
                Foods to Avoid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {condition.foodsToAvoid.map((food, index) => (
                  <Badge key={index} variant="secondary" className="bg-destructive/10 text-destructive">
                    {food}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Nutrition Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-warning" />
                Nutrition Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {condition.nutritionTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {index + 1}
                    </span>
                    <span className="text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Medication Interactions */}
          {condition.medicationInteractions && condition.medicationInteractions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-warning" />
                  Medication Interactions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Alert className="border-warning bg-warning/10">
                  <AlertDescription>
                    <ul className="space-y-2">
                      {condition.medicationInteractions.map((interaction, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 mt-0.5 text-warning flex-shrink-0" />
                          <span className="text-sm">{interaction}</span>
                        </li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* Lifestyle Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-secondary" />
                Lifestyle Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {condition.lifestyleRecommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-0.5 text-secondary flex-shrink-0" />
                    <span className="text-sm">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/questionnaire" className="block">
                <Button className="w-full">Complete Health Assessment</Button>
              </Link>
              <Link to="/calculators" className="block">
                <Button variant="outline" className="w-full">Use Nutrition Calculators</Button>
              </Link>
              <Link to="/resources" className="block">
                <Button variant="outline" className="w-full">Download Meal Plans</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Related Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Related Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/food-allergies" className="block text-sm text-primary hover:underline">
                → Check Food Allergens
              </Link>
              <Link to="/food-safety" className="block text-sm text-primary hover:underline">
                → Food Safety Guidelines
              </Link>
              <Link to="/calculators?type=meal" className="block text-sm text-primary hover:underline">
                → Meal Nutrition Calculator
              </Link>
              <Link to="/game" className="block text-sm text-primary hover:underline">
                → Educational Game
              </Link>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-lg text-destructive">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-sm text-muted-foreground">
                If you're experiencing a medical emergency, seek immediate medical attention.
              </p>
              <Link to="/emergency">
                <Button variant="destructive" className="w-full">
                  Emergency Resources
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
