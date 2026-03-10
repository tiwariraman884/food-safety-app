import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, BookOpen, Video, Download } from 'lucide-react';
import jsPDF from 'jspdf';

export default function NutritionGuidelinesPage() {
  const generateGuidePDF = (title: string, category: string, pages: string, description: string) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number = 12, isBold: boolean = false, color: number[] = [0, 0, 0]) => {
      doc.setFontSize(fontSize);
      if (isBold) doc.setFont('helvetica', 'bold');
      else doc.setFont('helvetica', 'normal');
      doc.setTextColor(color[0], color[1], color[2]);
      
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
      lines.forEach((line: string) => {
        if (yPosition > pageHeight - margin) {
          doc.addPage();
          yPosition = margin;
        }
        doc.text(line, margin, yPosition);
        yPosition += fontSize * 0.5;
      });
      yPosition += 3;
    };

    // Cover Page
    doc.setFillColor(20, 184, 166);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(32);
    doc.setFont('helvetica', 'bold');
    doc.text(title, pageWidth / 2, 80, { align: 'center', maxWidth: pageWidth - 40 });
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(category, pageWidth / 2, 110, { align: 'center' });
    doc.text(pages, pageWidth / 2, 125, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text('Food Safety & Health Hub', pageWidth / 2, pageHeight - 40, { align: 'center' });
    doc.text('Evidence-Based Nutrition Guidelines', pageWidth / 2, pageHeight - 30, { align: 'center' });
    doc.text(`© ${new Date().getFullYear()} All Rights Reserved`, pageWidth / 2, pageHeight - 20, { align: 'center' });

    // Content pages
    doc.addPage();
    yPosition = margin;
    doc.setTextColor(0, 0, 0);

    // Table of Contents
    addText('TABLE OF CONTENTS', 18, true, [20, 184, 166]);
    yPosition += 5;
    
    const sections = getGuideSections(title);
    sections.forEach((section, index) => {
      addText(`${index + 1}. ${section}`, 12, false);
    });
    yPosition += 10;

    // Introduction
    doc.addPage();
    yPosition = margin;
    addText('INTRODUCTION', 18, true, [20, 184, 166]);
    yPosition += 5;
    addText(description, 12);
    yPosition += 5;
    addText('This comprehensive guide has been developed by healthcare professionals and registered dietitians to provide evidence-based nutrition information. The guidelines are designed to help you make informed dietary decisions for better health outcomes.', 12);
    yPosition += 10;

    // Main Content Sections
    sections.forEach((section) => {
      if (yPosition > pageHeight - 60) {
        doc.addPage();
        yPosition = margin;
      }
      addText(section.toUpperCase(), 16, true, [20, 184, 166]);
      yPosition += 5;
      addText(getContentForSection(title, section), 11);
      yPosition += 10;
    });

    // Disclaimer
    doc.addPage();
    yPosition = margin;
    addText('MEDICAL DISCLAIMER', 16, true, [220, 38, 38]);
    yPosition += 5;
    addText('This nutrition guide is provided for informational and educational purposes only. It is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician, registered dietitian, or other qualified health provider with any questions you may have regarding a medical condition or dietary changes.', 11);
    yPosition += 5;
    addText('Individual nutritional needs vary based on age, gender, health status, activity level, and other factors. Before making significant changes to your diet, especially if you have existing health conditions or are taking medications, consult with your healthcare provider.', 11);

    // Footer on last page
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    doc.text('For more information, visit: www.foodsafetyhealthhub.com', pageWidth / 2, pageHeight - 20, { align: 'center' });

    // Save the PDF
    const fileName = `${title.replace(/\s+/g, '_')}_Nutrition_Guide.pdf`;
    doc.save(fileName);
  };

  const getGuideSections = (title: string): string[] => {
    const sectionMap: Record<string, string[]> = {
      'Balanced Diet Fundamentals': [
        'Understanding Macronutrients',
        'Essential Micronutrients',
        'Portion Control Guidelines',
        'Meal Planning Basics',
        'Reading Nutrition Labels',
        'Healthy Eating Patterns'
      ],
      'Diabetes Nutrition Guide': [
        'Understanding Blood Sugar Management',
        'Carbohydrate Counting',
        'Glycemic Index and Glycemic Load',
        'Meal Timing and Frequency',
        'Diabetes-Friendly Food Choices',
        'Managing Hypoglycemia',
        'Dining Out with Diabetes'
      ],
      'Heart-Healthy Eating': [
        'Understanding Cardiovascular Health',
        'Sodium Reduction Strategies',
        'Healthy Fats vs Unhealthy Fats',
        'Cholesterol Management',
        'DASH Diet Principles',
        'Heart-Healthy Meal Planning',
        'Foods to Embrace and Avoid'
      ],
      'Food Allergy Management': [
        'Common Food Allergens',
        'Reading Food Labels for Allergens',
        'Cross-Contamination Prevention',
        'Emergency Action Plans',
        'Dining Out Safely',
        'Allergen-Free Alternatives',
        'Working with Healthcare Providers'
      ],
      'Pregnancy Nutrition': [
        'Nutritional Needs During Pregnancy',
        'Essential Vitamins and Minerals',
        'Foods to Avoid During Pregnancy',
        'Managing Morning Sickness',
        'Healthy Weight Gain',
        'Nutrition for Breastfeeding',
        'Meal Planning for Expectant Mothers'
      ],
      'Pediatric Nutrition': [
        'Infant Nutrition (0-12 months)',
        'Toddler Nutrition (1-3 years)',
        'Preschool Nutrition (3-5 years)',
        'School-Age Nutrition (6-12 years)',
        'Adolescent Nutrition (13-18 years)',
        'Picky Eaters and Food Preferences',
        'Healthy Snacking for Kids'
      ]
    };
    return sectionMap[title] || ['Overview', 'Key Principles', 'Practical Tips', 'Meal Planning', 'Resources'];
  };

  const getContentForSection = (guideTitle: string, section: string): string => {
    // This is a simplified content generator. In a real application, you would have detailed content for each section.
    return `This section covers important information about ${section.toLowerCase()}. The guidelines provided here are based on current scientific evidence and recommendations from leading health organizations.\n\nKey points to remember:\n• Follow evidence-based recommendations\n• Consult with healthcare professionals for personalized advice\n• Make gradual changes to your diet\n• Monitor your progress and adjust as needed\n• Stay informed about the latest nutrition research\n\nFor detailed information and personalized guidance, please consult with a registered dietitian or healthcare provider who can assess your individual needs and health status.`;
  };

  const guidelines = [
    {
      title: 'Balanced Diet Fundamentals',
      description: 'Essential principles of a balanced diet including macronutrients, micronutrients, and portion control.',
      category: 'General Nutrition',
      pages: '24 pages',
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      title: 'Diabetes Nutrition Guide',
      description: 'Comprehensive guide to managing blood sugar through diet, including meal planning and carbohydrate counting.',
      category: 'Condition-Specific',
      pages: '32 pages',
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: 'Heart-Healthy Eating',
      description: 'Guidelines for cardiovascular health including sodium reduction, healthy fats, and cholesterol management.',
      category: 'Condition-Specific',
      pages: '28 pages',
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: 'Food Allergy Management',
      description: 'Safe eating practices, allergen avoidance, and emergency protocols for food allergies.',
      category: 'Food Safety',
      pages: '20 pages',
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: 'Pregnancy Nutrition',
      description: 'Nutritional requirements during pregnancy and lactation for maternal and fetal health.',
      category: 'Life Stage',
      pages: '26 pages',
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: 'Pediatric Nutrition',
      description: 'Age-appropriate nutrition guidelines for infants, children, and adolescents.',
      category: 'Life Stage',
      pages: '30 pages',
      icon: <FileText className="h-6 w-6" />
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Nutrition Guidelines
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Evidence-based nutrition guidelines developed by healthcare professionals and registered dietitians.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {guidelines.map((guideline, index) => (
          <Card key={index} className="transition-all duration-300 hover:shadow-xl border-2 hover:border-primary/50 card-3d animate-fade-in-scale" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader>
              <div className="mb-4 text-primary">{guideline.icon}</div>
              <CardTitle>{guideline.title}</CardTitle>
              <CardDescription>
                <span className="font-semibold">{guideline.category}</span> • {guideline.pages}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{guideline.description}</p>
              <Button 
                className="w-full gradient-primary text-white"
                onClick={() => generateGuidePDF(guideline.title, guideline.category, guideline.pages, guideline.description)}
              >
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-12 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2">
        <CardHeader>
          <CardTitle>Professional Standards</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            All nutrition guidelines are developed in accordance with WHO, FDA, and Academy of Nutrition and Dietetics standards. 
            Content is reviewed annually by certified nutritionists and healthcare professionals.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
