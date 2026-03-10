import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Shield, BookOpen, AlertCircle, FileText, Video, Download } from 'lucide-react';

export default function FoodSafetyPage() {
  const categories = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: 'Understanding Food Labels',
      description: 'Learn to read and interpret food labels, ingredient lists, and nutritional information',
      color: 'text-primary',
      topics: [
        'How to read ingredient lists',
        'Understanding nutritional facts panels',
        'Identifying allergen warnings',
        'Decoding manufacturing dates and expiry',
        'Recognizing food additives and preservatives',
        'Understanding serving sizes'
      ]
    },
    {
      icon: <AlertCircle className="h-6 w-6" />,
      title: 'Food Allergens Encyclopedia',
      description: 'Complete database of food allergens with identification and management',
      color: 'text-destructive',
      topics: [
        'Major food allergens (Top 8)',
        'Hidden allergen sources',
        'Cross-contamination prevention',
        'Reading labels for allergens',
        'Restaurant dining safety',
        'Emergency response protocols'
      ]
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Food Storage Guidelines',
      description: 'Proper storage methods, shelf life, and safety protocols',
      color: 'text-secondary',
      topics: [
        'Refrigerator storage temperatures',
        'Freezer storage guidelines',
        'Pantry organization tips',
        'Shelf life of common foods',
        'Preventing foodborne illness',
        'Safe thawing methods'
      ]
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: 'Healthy Eating for Specific Conditions',
      description: 'Condition-specific dietary recommendations and meal planning',
      color: 'text-info',
      topics: [
        'Diabetes-friendly eating',
        'Heart-healthy diet guidelines',
        'Kidney disease nutrition',
        'Digestive disorder diets',
        'Food for mental health',
        'Pregnancy and lactation nutrition'
      ]
    }
  ];

  const faqs = [
    {
      question: 'How long can I safely store cooked food in the refrigerator?',
      answer: 'Cooked food should be stored in the refrigerator within 2 hours of cooking and consumed within 3-4 days. Always store in airtight containers and reheat thoroughly before eating.'
    },
    {
      question: 'What temperature should my refrigerator be?',
      answer: 'Your refrigerator should be kept at or below 40°F (4°C), and your freezer at 0°F (-18°C) or below. Use a refrigerator thermometer to ensure proper temperatures.'
    },
    {
      question: 'How can I prevent cross-contamination in my kitchen?',
      answer: 'Use separate cutting boards for raw meat and vegetables, wash hands frequently, clean surfaces with hot soapy water, and store raw meat on the bottom shelf of the refrigerator to prevent drips.'
    },
    {
      question: 'What does "best before" date mean?',
      answer: '"Best before" indicates when the food will be at its best quality. It\'s not a safety date. Food can still be safe to eat after this date if stored properly, though quality may decline.'
    },
    {
      question: 'How do I know if food has gone bad?',
      answer: 'Signs include unusual odor, color changes, mold growth, slimy texture, or off taste. When in doubt, throw it out. Never taste food to determine if it\'s safe.'
    },
    {
      question: 'Is it safe to eat food past its expiration date?',
      answer: 'It depends on the type of food and how it\'s been stored. "Use by" dates are for safety, while "best before" dates are for quality. Always check for signs of spoilage.'
    },
    {
      question: 'How can I safely thaw frozen food?',
      answer: 'Safe methods include: in the refrigerator (slowest but safest), in cold water (change water every 30 minutes), or in the microwave (cook immediately after). Never thaw at room temperature.'
    },
    {
      question: 'What are the most common food allergens?',
      answer: 'The top 8 allergens are: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, and soybeans. Sesame is also recognized as a major allergen in many countries.'
    }
  ];

  const latestNews = [
    {
      date: '2026-01-02',
      title: 'New Food Labeling Regulations Take Effect',
      summary: 'Updated allergen labeling requirements now mandatory for all packaged foods.',
      badge: 'Regulation'
    },
    {
      date: '2026-01-01',
      title: 'Recall Alert: Contaminated Lettuce Products',
      summary: 'Several brands of romaine lettuce recalled due to E. coli contamination.',
      badge: 'Recall'
    },
    {
      date: '2025-12-28',
      title: 'Study: Benefits of Mediterranean Diet Confirmed',
      summary: 'New research reinforces heart health benefits of Mediterranean eating patterns.',
      badge: 'Research'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">Food Safety Information Center</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Comprehensive guides, latest updates, and best practices for safe food handling and healthy eating
        </p>
      </div>

      {/* Latest News Section */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-bold">Latest Food Safety News & Alerts</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {latestNews.map((news, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Badge>{news.badge}</Badge>
                  <span className="text-xs text-muted-foreground">{news.date}</span>
                </div>
                <CardTitle className="text-lg">{news.title}</CardTitle>
                <CardDescription>{news.summary}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Information Categories */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-bold">Information Categories</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <Card key={index} className="transition-all hover:shadow-lg">
              <CardHeader>
                <div className={`mb-4 ${category.color}`}>{category.icon}</div>
                <CardTitle>{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start gap-2 text-sm">
                      <span className="text-primary">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Reference Guides */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-bold">Quick Reference Guides</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Download className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Food Storage Chart</h3>
              <p className="text-sm text-muted-foreground">Printable storage guidelines</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Download className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Allergen Card</h3>
              <p className="text-sm text-muted-foreground">Restaurant dining card</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Video className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Video Tutorials</h3>
              <p className="text-sm text-muted-foreground">Safe food handling demos</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <FileText className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold">Meal Planning Guide</h3>
              <p className="text-sm text-muted-foreground">Healthy meal templates</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-bold">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Cultural Food Safety */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle>Cultural Food Safety Practices</CardTitle>
          <CardDescription>
            Region-specific food safety practices for Indian and international cuisines
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-semibold">Indian Cuisine Safety</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Proper spice storage to prevent contamination</li>
                <li>• Safe handling of dairy products in hot climates</li>
                <li>• Traditional food preservation methods</li>
                <li>• Street food safety guidelines</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-semibold">International Guidelines</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• WHO food safety standards</li>
                <li>• FDA guidelines for imported foods</li>
                <li>• EU food safety regulations</li>
                <li>• Travel food safety tips</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
