import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, AlertTriangle, CheckCircle, XCircle, Lightbulb, ShieldAlert } from 'lucide-react';
import { getAllergenById } from '@/data/foodAllergens';

export default function AllergenDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const allergen = id ? getAllergenById(id) : undefined;

  if (!allergen) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="mb-4 text-2xl font-bold">Allergen Not Found</h1>
        <p className="mb-6 text-muted-foreground">The allergen you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/food-allergies')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Food Allergies
        </Button>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      common: 'bg-destructive/10 text-destructive',
      additional: 'bg-warning/10 text-warning',
      regional: 'bg-info/10 text-info'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => navigate('/food-allergies')} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Food Allergies
      </Button>

      {/* Header */}
      <div className="mb-8">
        <Badge className={`mb-4 ${getCategoryColor(allergen.category)}`}>
          {allergen.category} allergen
        </Badge>
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">{allergen.name}</h1>
        <p className="text-lg text-muted-foreground">{allergen.description}</p>
      </div>

      {/* Emergency Alert */}
      <Alert className="mb-8 border-destructive bg-destructive/10">
        <ShieldAlert className="h-4 w-4 text-destructive" />
        <AlertDescription className="text-sm">
          <strong>Emergency Warning:</strong> Severe allergic reactions can be life-threatening. Always carry prescribed emergency medication and seek immediate medical attention if you experience symptoms of anaphylaxis.
        </AlertDescription>
      </Alert>

      <div className="grid gap-8 xl:grid-cols-3">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-8">
          {/* Common Sources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Common Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {allergen.commonSources.map((source, index) => (
                  <Badge key={index} variant="secondary" className="bg-destructive/10 text-destructive">
                    {source}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hidden Sources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-warning" />
                Hidden Sources (Watch Out!)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 border-warning bg-warning/10">
                <AlertDescription className="text-sm">
                  These foods may contain {allergen.name.toLowerCase()} even when not obvious. Always read labels carefully!
                </AlertDescription>
              </Alert>
              <div className="flex flex-wrap gap-2">
                {allergen.hiddenSources.map((source, index) => (
                  <Badge key={index} variant="secondary" className="bg-warning/10 text-warning">
                    {source}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cross-Reactivity */}
          {allergen.crossReactivity.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Cross-Reactivity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted-foreground">
                  If you're allergic to {allergen.name.toLowerCase()}, you may also react to:
                </p>
                <div className="flex flex-wrap gap-2">
                  {allergen.crossReactivity.map((item, index) => (
                    <Badge key={index} variant="secondary" className="bg-warning/10 text-warning">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Symptoms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Allergic Reaction Symptoms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {allergen.symptoms.map((symptom, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 mt-0.5 text-destructive flex-shrink-0" />
                    <span className="text-sm">{symptom}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Management Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Management Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {allergen.managementTips.map((tip, index) => (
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

          {/* Safe Alternatives */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                Safe Alternatives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-sm text-muted-foreground">
                Consider these alternatives to replace {allergen.name.toLowerCase()} in your diet:
              </p>
              <div className="flex flex-wrap gap-2">
                {allergen.alternatives.map((alternative, index) => (
                  <Badge key={index} variant="secondary" className="bg-success/10 text-success">
                    {alternative}
                  </Badge>
                ))}
              </div>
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
              <Link to="/emergency" className="block">
                <Button variant="destructive" className="w-full">Emergency Protocols</Button>
              </Link>
              <Link to="/questionnaire" className="block">
                <Button className="w-full">Complete Health Assessment</Button>
              </Link>
              <Link to="/calculators?type=meal" className="block">
                <Button variant="outline" className="w-full">Check Food Nutrition</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Label Reading Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Label Reading Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Always read ingredient lists completely</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Look for allergen warnings</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Check for cross-contamination notices</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>Re-read labels each time you buy</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>When in doubt, leave it out</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Related Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Related Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/food-safety" className="block text-sm text-primary hover:underline">
                → Food Safety Guidelines
              </Link>
              <Link to="/resources" className="block text-sm text-primary hover:underline">
                → Download Allergen Cards
              </Link>
              <Link to="/health-conditions" className="block text-sm text-primary hover:underline">
                → Related Health Conditions
              </Link>
              <Link to="/game" className="block text-sm text-primary hover:underline">
                → Test Your Knowledge
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
