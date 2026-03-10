import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileText, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import { questionnaireData } from '@/data/questionnaireData';
import { QuestionnaireResponse } from '@/types/health';
import jsPDF from 'jspdf';

export default function QuestionnairePage() {
  const [currentSection, setCurrentSection] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [showResults, setShowResults] = useState(false);

  const questionnaireFaqs = [
    {
      question: 'Why do you ask for age, height, and weight?',
      answer:
        'These details help calculate baseline health indicators and improve the relevance of nutrition guidance.',
    },
    {
      question: 'Is my questionnaire data saved?',
      answer:
        'Your responses are stored locally in your browser to personalize recommendations and improve continuity across sessions.',
    },
    {
      question: 'Can I update my answers later?',
      answer:
        'Yes. You can retake the questionnaire anytime and generate a new personalized profile and report.',
    },
    {
      question: 'Does this replace medical advice?',
      answer:
        'No. The questionnaire provides educational guidance and does not replace diagnosis or treatment from qualified healthcare professionals.',
    },
  ];

  useEffect(() => {
    localStorage.setItem('food_health_questionnaire_v1', JSON.stringify(responses));
  }, [responses]);

  const totalSections = questionnaireData.length;
  const progress = ((currentSection + 1) / totalSections) * 100;

  const handleResponse = (questionId: string, value: any) => {
    setResponses({ ...responses, [questionId]: value });
  };

  const handleCheckboxChange = (questionId: string, option: string, checked: boolean) => {
    const current = responses[questionId] || [];
    if (checked) {
      setResponses({ ...responses, [questionId]: [...current, option] });
    } else {
      setResponses({ ...responses, [questionId]: current.filter((v: string) => v !== option) });
    }
  };

  const canProceed = () => {
    // Check if patient name is filled on first section
    if (currentSection === 0 && !responses['patient-name']) {
      return false;
    }
    
    const section = questionnaireData[currentSection];
    return section.questions.every(q => {
      if (!q.required) return true;
      const response = responses[q.id];
      if (q.type === 'checkbox') return response && response.length > 0;
      return response !== undefined && response !== '';
    });
  };

  const handleNext = () => {
    if (currentSection < totalSections - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const calculateHealthScore = () => {
    let score = 100;
    
    // Deduct points for risk factors
    const conditions = responses['conditions'] || [];
    if (conditions.length > 0 && !conditions.includes('None')) {
      score -= Math.min(conditions.length * 5, 30);
    }
    
    const allergies = responses['allergies'] || [];
    if (allergies.length > 0 && !allergies.includes('None')) {
      score -= Math.min(allergies.length * 3, 15);
    }
    
    // Dietary habits
    if (responses['fruit-frequency'] === 'Rarely') score -= 5;
    if (responses['vegetable-frequency'] === 'Rarely') score -= 5;
    if (responses['processed-food'] === 'Daily') score -= 10;
    if (responses['water-intake'] === 'Less than 4 glasses') score -= 5;
    if (responses['sugary-beverages'] === 'Daily') score -= 10;
    
    // Lifestyle factors
    if (responses['smoking'] === 'Yes - Daily') score -= 15;
    if (responses['alcohol'] === 'Daily') score -= 10;
    if (responses['activity-level'] === 'Sedentary') score -= 10;
    
    return Math.max(score, 0);
  };

  const getRecommendations = () => {
    const recommendations: string[] = [];
    
    // Based on conditions
    const conditions = responses['conditions'] || [];
    if (conditions.includes('Type 2 Diabetes') || conditions.includes('Type 1 Diabetes')) {
      recommendations.push('Focus on low glycemic index foods and monitor carbohydrate intake');
      recommendations.push('Consider using our Glycemic Load Calculator for meal planning');
    }
    if (conditions.includes('Hypertension')) {
      recommendations.push('Follow DASH diet principles and limit sodium to 1500-2300mg daily');
      recommendations.push('Increase potassium-rich foods like bananas and leafy greens');
    }
    
    // Based on dietary habits
    if (responses['fruit-frequency'] === 'Rarely' || responses['vegetable-frequency'] === 'Rarely') {
      recommendations.push('Aim to include at least 5 servings of fruits and vegetables daily');
    }
    if (responses['water-intake'] === 'Less than 4 glasses') {
      recommendations.push('Increase water intake - use our Water Calculator to find your target');
    }
    if (responses['processed-food'] === 'Daily') {
      recommendations.push('Reduce processed food consumption and focus on whole, unprocessed foods');
    }
    
    // Based on lifestyle
    if (responses['activity-level'] === 'Sedentary') {
      recommendations.push('Incorporate at least 30 minutes of moderate physical activity daily');
    }
    if (responses['smoking'] === 'Yes - Daily' || responses['smoking'] === 'Yes - Occasionally') {
      recommendations.push('Consider smoking cessation programs for better health outcomes');
    }
    
    // General recommendations
    recommendations.push('Complete our nutrition calculators to track your daily intake');
    recommendations.push('Download meal plans specific to your health conditions');
    
    return recommendations;
  };

  const downloadHealthReport = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number = 12, isBold: boolean = false) => {
      doc.setFontSize(fontSize);
      if (isBold) doc.setFont('helvetica', 'bold');
      else doc.setFont('helvetica', 'normal');
      
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
      lines.forEach((line: string) => {
        if (yPosition > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
        doc.text(line, margin, yPosition);
        yPosition += fontSize * 0.5;
      });
      yPosition += 5;
    };

    // Header
    doc.setFillColor(20, 184, 166);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('Health Assessment Report', pageWidth / 2, 25, { align: 'center' });
    
    yPosition = 50;
    doc.setTextColor(0, 0, 0);

    // Patient Information
    addText('PATIENT INFORMATION', 16, true);
    if (responses['patient-name']) addText(`Name: ${responses['patient-name']}`);
    if (responses['age']) addText(`Age: ${responses['age']} years`);
    if (responses['gender']) addText(`Gender: ${responses['gender']}`);
    if (responses['height']) addText(`Height: ${responses['height']} cm`);
    if (responses['weight']) addText(`Weight: ${responses['weight']} kg`);
    addText(`Report Date: ${new Date().toLocaleDateString()}`);
    yPosition += 5;

    // Health Score
    const healthScore = calculateHealthScore();
    addText('HEALTH SCORE', 16, true);
    addText(`Overall Score: ${healthScore}/100`);
    let scoreCategory = 'Needs Improvement';
    if (healthScore >= 80) scoreCategory = 'Excellent';
    else if (healthScore >= 60) scoreCategory = 'Good';
    else if (healthScore >= 40) scoreCategory = 'Fair';
    addText(`Category: ${scoreCategory}`);
    yPosition += 5;

    // Health Conditions
    if (responses['conditions'] && responses['conditions'].length > 0) {
      addText('HEALTH CONDITIONS', 16, true);
      responses['conditions'].forEach((condition: string) => {
        addText(`• ${condition}`);
      });
      yPosition += 5;
    }

    // Food Allergies
    if (responses['allergies'] && responses['allergies'].length > 0 && !responses['allergies'].includes('None')) {
      addText('FOOD ALLERGIES', 16, true);
      addText('⚠ IMPORTANT: Always carry emergency medication if prescribed', 12, true);
      responses['allergies'].forEach((allergy: string) => {
        addText(`• ${allergy}`);
      });
      yPosition += 5;
    }

    // Dietary Preferences
    if (responses['dietary-preference']) {
      addText('DIETARY PREFERENCES', 16, true);
      addText(`Preference: ${responses['dietary-preference']}`);
      yPosition += 5;
    }

    // Recommendations
    const recommendations = getRecommendations();
    addText('PERSONALIZED RECOMMENDATIONS', 16, true);
    recommendations.forEach((rec, index) => {
      addText(`${index + 1}. ${rec}`);
    });
    yPosition += 10;

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    const footerY = pageHeight - 15;
    doc.text('Food Safety & Health Hub', pageWidth / 2, footerY, { align: 'center' });
    doc.text('This report is for informational purposes only. Consult healthcare professionals for medical advice.', pageWidth / 2, footerY + 5, { align: 'center' });

    // Save the PDF
    const fileName = responses['patient-name'] 
      ? `${responses['patient-name'].replace(/\s+/g, '_')}_Health_Report.pdf`
      : 'Health_Assessment_Report.pdf';
    doc.save(fileName);
  };


  if (showResults) {
    const healthScore = calculateHealthScore();
    const recommendations = getRecommendations();
    
    return (
      <div className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/f8c7464f-c1a5-4dc5-bcb8-cc3bb6942752.jpg"
            alt="Health questionnaire background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 py-8 xl:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <CheckCircle className="mx-auto mb-4 h-16 w-16 text-success" />
            <h1 className="mb-4 text-4xl font-bold">
              {responses['patient-name'] ? `${responses['patient-name']}'s Health Profile` : 'Your Health Profile Results'}
            </h1>
            <p className="text-lg text-muted-foreground">
              Based on your responses, here's your personalized health assessment
            </p>
          </div>

          {/* Patient Profile Card */}
          {responses['patient-name'] && (
            <Card className="mb-8 border-2 border-primary/30 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Patient Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                    <p className="text-lg font-semibold">{responses['patient-name']}</p>
                  </div>
                  {responses['age'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Age</p>
                      <p className="text-lg font-semibold">{responses['age']} years</p>
                    </div>
                  )}
                  {responses['gender'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Gender</p>
                      <p className="text-lg font-semibold">{responses['gender']}</p>
                    </div>
                  )}
                  {responses['height'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Height</p>
                      <p className="text-lg font-semibold">{responses['height']} cm</p>
                    </div>
                  )}
                  {responses['weight'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Weight</p>
                      <p className="text-lg font-semibold">{responses['weight']} kg</p>
                    </div>
                  )}
                  {responses['activity-level'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Activity Level</p>
                      <p className="text-lg font-semibold">{responses['activity-level']}</p>
                    </div>
                  )}
                  {responses['dietary-preference'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Dietary Preference</p>
                      <p className="text-lg font-semibold">{responses['dietary-preference']}</p>
                    </div>
                  )}
                  {responses['health-goal'] && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Health Goal</p>
                      <p className="text-lg font-semibold">{responses['health-goal']}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Health Score */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Overall Health Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="mb-4 text-6xl font-bold text-primary">{healthScore}/100</div>
                <Progress value={healthScore} className="mb-4" />
                <Badge className={
                  healthScore >= 80 ? 'bg-success' :
                  healthScore >= 60 ? 'bg-warning' :
                  'bg-destructive'
                }>
                  {healthScore >= 80 ? 'Excellent' : healthScore >= 60 ? 'Good' : 'Needs Improvement'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Personalized Recommendations */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {responses['patient-name'] ? `Recommendations for ${responses['patient-name']}` : 'Personalized Recommendations'}
              </CardTitle>
              <CardDescription>
                Based on your health profile, here are specific actions you can take
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {index + 1}
                    </span>
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Health Conditions Summary */}
          {responses['conditions'] && responses['conditions'].length > 0 && !responses['conditions'].includes('None') && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Your Health Conditions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {responses['conditions'].map((condition: string, index: number) => (
                    <Badge key={index} variant="secondary">{condition}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Food Allergies Summary */}
          {responses['allergies'] && responses['allergies'].length > 0 && !responses['allergies'].includes('None') && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Your Food Allergies</CardTitle>
              </CardHeader>
              <CardContent>
                <Alert className="mb-4 border-destructive bg-destructive/10">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <AlertDescription>
                    Always carry emergency medication if prescribed and inform others about your allergies
                  </AlertDescription>
                </Alert>
                <div className="flex flex-wrap gap-2">
                  {responses['allergies'].map((allergy: string, index: number) => (
                    <Badge key={index} variant="secondary" className="bg-destructive/10 text-destructive">{allergy}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button className="flex-1" onClick={downloadHealthReport}>
              <Download className="mr-2 h-4 w-4" />
              Download Health Report
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => {
              setShowResults(false);
              setCurrentSection(0);
              setResponses({});
            }}>
              Start New Assessment
            </Button>
          </div>
        </div>
      </div>
      </div>
    );
  }

  const section = questionnaireData[currentSection];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://miaoda-site-img.s3cdn.medo.dev/images/f8c7464f-c1a5-4dc5-bcb8-cc3bb6942752.jpg"
          alt="Health questionnaire background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 xl:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold xl:text-5xl">Health Questionnaire</h1>
          <p className="text-lg text-muted-foreground">
            Complete this comprehensive assessment to receive personalized dietary recommendations
          </p>
        </div>

        {/* Patient Name Input - Always visible */}
        {currentSection === 0 && (
          <Card className="mb-8 border-2 border-primary/30 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Patient Information
              </CardTitle>
              <CardDescription>
                Please enter your name to create your personalized health profile
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <Label htmlFor="patient-name" className="text-base font-semibold">
                  Full Name <span className="text-destructive ml-1">*</span>
                </Label>
                <Input
                  id="patient-name"
                  type="text"
                  value={responses['patient-name'] || ''}
                  onChange={(e) => handleResponse('patient-name', e.target.value)}
                  placeholder="Enter your full name"
                  className="text-lg border-2 focus:border-primary"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  This name will be used to personalize your health profile and recommendations
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium">Section {currentSection + 1} of {totalSections}</span>
            <span className="text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} />
        </div>

        {/* Current Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {section.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {section.questions.map((question) => (
              <div key={question.id} className="space-y-3">
                <Label className="text-base">
                  {question.text}
                  {question.required && <span className="text-destructive ml-1">*</span>}
                </Label>

                {question.type === 'radio' && question.options && (
                  <RadioGroup
                    value={responses[question.id]}
                    onValueChange={(value) => handleResponse(question.id, value)}
                  >
                    {question.options.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                        <Label htmlFor={`${question.id}-${option}`} className="font-normal cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {question.type === 'checkbox' && question.options && (
                  <div className="space-y-2">
                    {question.options.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${question.id}-${option}`}
                          checked={(responses[question.id] || []).includes(option)}
                          onCheckedChange={(checked) => handleCheckboxChange(question.id, option, checked as boolean)}
                        />
                        <Label htmlFor={`${question.id}-${option}`} className="font-normal cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                )}

                {question.type === 'number' && (
                  <Input
                    type="number"
                    value={responses[question.id] || ''}
                    onChange={(e) => handleResponse(question.id, e.target.value)}
                    placeholder="Enter value"
                  />
                )}

                {question.type === 'text' && (
                  <Input
                    type="text"
                    value={responses[question.id] || ''}
                    onChange={(e) => handleResponse(question.id, e.target.value)}
                    placeholder="Enter text"
                  />
                )}

                {question.type === 'textarea' && (
                  <Textarea
                    value={responses[question.id] || ''}
                    onChange={(e) => handleResponse(question.id, e.target.value)}
                    placeholder="Enter details"
                    rows={3}
                  />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentSection === 0}
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {currentSection === totalSections - 1 ? 'View Results' : 'Next'}
          </Button>
        </div>

        {/* FAQ Section */}
        <section className="mt-12 xl:mt-16">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold xl:text-4xl">FAQs</h2>
            <p className="mt-2 text-muted-foreground">
              Common questions about the Health Questionnaire and how your responses are used.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {questionnaireFaqs.map((faq) => (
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
    </div>
  );
}
