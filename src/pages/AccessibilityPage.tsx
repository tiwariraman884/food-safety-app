import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function AccessibilityPage() {
  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Accessibility Statement
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Our commitment to making health information accessible to everyone.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>WCAG 2.1 AA Compliance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Food Safety & Health Hub is designed to meet Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
            </p>
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Keyboard navigation support for all interactive elements</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Screen reader compatibility with proper ARIA labels</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Sufficient color contrast ratios (minimum 4.5:1)</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Resizable text up to 200% without loss of functionality</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Alternative text for all images and graphics</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                <span className="text-sm">Clear and consistent navigation structure</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assistive Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Our website is compatible with popular assistive technologies including JAWS, NVDA, VoiceOver, and TalkBack screen readers.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feedback and Support</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              If you experience any accessibility barriers or have suggestions for improvement, please contact us at accessibility@foodsafetyhub.com. 
              We are committed to continuous improvement and welcome your feedback.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
