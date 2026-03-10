import { useMemo, useState } from 'react';
import { Download, FileText, QrCode, Image, Calendar, Users, Globe, Palette } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import type { ToolkitResource, LiteracyLevel } from '@/types/healthcare-portal.types';

interface PatientCommunicationToolkitProps {
  resources: ToolkitResource[];
}

export function PatientCommunicationToolkit({ resources }: PatientCommunicationToolkitProps) {
  const [diseaseFilter, setDiseaseFilter] = useState<string>('all');
  const [literacyFilter, setLiteracyFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [dietFilter, setDietFilter] = useState<string>('all');

  // Extract unique filter options
  const diseaseOptions = useMemo(() => Array.from(new Set(resources.map((r) => r.diseaseType))), [resources]);
  const literacyOptions = useMemo(() => Array.from(new Set(resources.map((r) => r.literacyLevel))), [resources]);
  const languageOptions = useMemo(() => Array.from(new Set(resources.map((r) => r.language))), [resources]);
  const dietOptions = useMemo(() => Array.from(new Set(resources.map((r) => r.dietType))), [resources]);

  // Filter resources
  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesDisease = diseaseFilter === 'all' || resource.diseaseType === diseaseFilter;
      const matchesLiteracy = literacyFilter === 'all' || resource.literacyLevel === literacyFilter;
      const matchesLanguage = languageFilter === 'all' || resource.language === languageFilter;
      const matchesDiet = dietFilter === 'all' || resource.dietType === dietFilter;
      return matchesDisease && matchesLiteracy && matchesLanguage && matchesDiet;
    });
  }, [resources, diseaseFilter, literacyFilter, languageFilter, dietFilter]);

  const getLiteracyColor = (level: LiteracyLevel) => {
    if (level === 'Basic') return 'bg-blue-50 text-blue-700 border-blue-200';
    if (level === 'Intermediate') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/80 to-cyan-50/60 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <Users className="h-6 w-6 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Patient Communication Toolkit</h2>
        </div>
        <p className="text-slate-600 max-w-3xl">
          Brandable, multi-language patient education materials with personalization features. Each resource includes printable PDFs, editable templates, visual infographics, and customizable meal plans for clinic integration.
        </p>
      </section>

      {/* Highlights */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <FileText className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Resources Available</p>
            <p className="text-2xl font-bold text-blue-700">{filteredResources.length}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Globe className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Languages</p>
            <p className="text-2xl font-bold text-blue-700">{languageOptions.length}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Palette className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Personalizable</p>
            <p className="text-2xl font-bold text-blue-700">Logo + Signature</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <QrCode className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Digital Access</p>
            <p className="text-2xl font-bold text-blue-700">QR Codes</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-blue-100 bg-white/95 shadow-md">
        <CardHeader>
          <CardTitle>Filter Resources</CardTitle>
          <CardDescription>Find the perfect toolkit for your patient population</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="disease-filter" className="text-sm font-medium">
                Disease Type
              </Label>
              <Select value={diseaseFilter} onValueChange={setDiseaseFilter}>
                <SelectTrigger id="disease-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Diseases</SelectItem>
                  {diseaseOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="literacy-filter" className="text-sm font-medium">
                Literacy Level
              </Label>
              <Select value={literacyFilter} onValueChange={setLiteracyFilter}>
                <SelectTrigger id="literacy-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {literacyOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="language-filter" className="text-sm font-medium">
                Language
              </Label>
              <Select value={languageFilter} onValueChange={setLanguageFilter}>
                <SelectTrigger id="language-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Languages</SelectItem>
                  {languageOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="diet-filter" className="text-sm font-medium">
                Diet Type
              </Label>
              <Select value={dietFilter} onValueChange={setDietFilter}>
                <SelectTrigger id="diet-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Diets</SelectItem>
                  {dietOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Toolkit Resources Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => (
          <Card key={resource.id} className="border-blue-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{resource.title}</CardTitle>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline">{resource.diseaseType}</Badge>
                <Badge className={getLiteracyColor(resource.literacyLevel)} variant="outline">
                  {resource.literacyLevel}
                </Badge>
                <Badge variant="outline">{resource.language}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-slate-600">Diet Type:</span>
                <span className="font-medium text-slate-900">{resource.dietType}</span>
              </div>

              {/* Download Options */}
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-700">Download Options</p>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    asChild
                  >
                    <a href={resource.pdfUrl} download>
                      <FileText className="h-4 w-4 mr-2" />
                      PDF Format
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-start"
                    asChild
                  >
                    <a href={resource.docxUrl} download>
                      <Download className="h-4 w-4 mr-2" />
                      DOCX Editable
                    </a>
                  </Button>
                </div>
              </div>

              {/* Resource Links */}
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-700">Resource Links</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Button variant="ghost" size="sm" asChild>
                    <a href={resource.qrUrl} target="_blank" rel="noopener noreferrer">
                      <QrCode className="h-4 w-4 mr-1" />
                      QR Code
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={resource.infographicUrl} target="_blank" rel="noopener noreferrer">
                      <Image className="h-4 w-4 mr-1" />
                      Infographic
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={resource.mealTemplateUrl} target="_blank" rel="noopener noreferrer">
                      <Calendar className="h-4 w-4 mr-1" />
                      7-Day Plan
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={resource.foodExchangeUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4 mr-1" />
                      Exchange List
                    </a>
                  </Button>
                </div>
              </div>

              {/* Personalization Note */}
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-sm text-amber-800">
                <p className="font-semibold mb-1">Personalization Available</p>
                <p>Add clinic logo, doctor signature, and patient-specific details to create branded, clinic-ready materials.</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <Card className="border-slate-200 bg-slate-50">
          <CardContent className="pt-6 text-center">
            <p className="text-slate-600">No resources match your filters. Try adjusting your selection.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
