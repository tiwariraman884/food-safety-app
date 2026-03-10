import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';

export default function ResearchPage() {
  const studies = [
    {
      title: 'Impact of Mediterranean Diet on Cardiovascular Health',
      authors: 'Smith J., et al.',
      journal: 'Journal of Nutrition',
      year: '2025',
      category: 'Cardiovascular Health'
    },
    {
      title: 'Glycemic Index and Diabetes Management: A Meta-Analysis',
      authors: 'Johnson M., et al.',
      journal: 'Diabetes Care',
      year: '2025',
      category: 'Metabolic Disorders'
    },
    {
      title: 'Food Allergy Prevention in Early Childhood',
      authors: 'Williams R., et al.',
      journal: 'Pediatric Allergy and Immunology',
      year: '2024',
      category: 'Food Allergies'
    },
    {
      title: 'Nutrition Interventions for Cancer Patients',
      authors: 'Brown L., et al.',
      journal: 'Clinical Nutrition',
      year: '2024',
      category: 'Cancer Care'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Research & Studies
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Latest peer-reviewed research and clinical studies in nutrition and food safety.
        </p>
      </div>

      <div className="space-y-4">
        {studies.map((study, index) => (
          <Card key={index} className="transition-all duration-300 hover:shadow-xl border-2 hover:border-primary/50 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{study.title}</CardTitle>
                  <CardDescription>
                    {study.authors} • {study.journal} • {study.year}
                  </CardDescription>
                </div>
                <FileText className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">{study.category}</span>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-12 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2">
        <CardHeader>
          <CardTitle>Research Partnerships</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We collaborate with leading universities and research institutions worldwide to provide evidence-based information. 
            All content is reviewed by our scientific advisory board and updated regularly based on the latest research findings.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
