import { useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Search,
  BookMarked,
  Microscope,
  Beaker,
  BookOpen,
  Users,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export interface ClinicalGuideline {
  id: string;
  title: string;
  condition: string;
  ageGroup: string;
  specialty: string;
  careLevel: string;
  summary: string;
  protocolPdf: string;
  evidenceLevel: 'Grade A' | 'Grade B' | 'Grade C';
  evidenceTags: ('Systematic Review' | 'RCT-backed' | 'Meta-analysis' | 'Expert Consensus')[];
  version: string;
  readTime: string;
  updatedAt: string;
  studies: Array<{ title: string; journal: string; url: string }>;
}

interface ClinicalKnowledgeHubProps {
  guidelines: ClinicalGuideline[];
}

export function ClinicalKnowledgeHub({ guidelines }: ClinicalKnowledgeHubProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [conditionFilter, setConditionFilter] = useState('all');
  const [ageGroupFilter, setAgeGroupFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [careLevelFilter, setCareLevelFilter] = useState('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  // Extract unique filter options
  const conditions = useMemo(() => Array.from(new Set(guidelines.map((g) => g.condition))), [guidelines]);
  const ageGroups = useMemo(() => Array.from(new Set(guidelines.map((g) => g.ageGroup))), [guidelines]);
  const specialties = useMemo(() => Array.from(new Set(guidelines.map((g) => g.specialty))), [guidelines]);
  const careLevels = useMemo(() => Array.from(new Set(guidelines.map((g) => g.careLevel))), [guidelines]);

  // Filter guidelines
  const filteredGuidelines = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return guidelines.filter((guideline) => {
      const matchesSearch =
        normalized.length === 0 ||
        guideline.title.toLowerCase().includes(normalized) ||
        guideline.summary.toLowerCase().includes(normalized);
      const matchesCondition = conditionFilter === 'all' || guideline.condition === conditionFilter;
      const matchesAge = ageGroupFilter === 'all' || guideline.ageGroup === ageGroupFilter;
      const matchesSpecialty = specialtyFilter === 'all' || guideline.specialty === specialtyFilter;
      const matchesCareLevel = careLevelFilter === 'all' || guideline.careLevel === careLevelFilter;

      return matchesSearch && matchesCondition && matchesAge && matchesSpecialty && matchesCareLevel;
    });
  }, [searchQuery, conditionFilter, ageGroupFilter, specialtyFilter, careLevelFilter, guidelines]);

  const toggleBookmark = (id: string) => {
    const newBookmarks = new Set(bookmarkedIds);
    if (newBookmarks.has(id)) {
      newBookmarks.delete(id);
    } else {
      newBookmarks.add(id);
    }
    setBookmarkedIds(newBookmarks);
  };

  const evidenceBadgeClass = (level: string): string => {
    if (level === 'Grade A') return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    if (level === 'Grade B') return 'bg-blue-100 text-blue-800 border-blue-300';
    return 'bg-amber-100 text-amber-800 border-amber-300';
  };

  const evidenceTagIcons = {
    'Systematic Review': <Microscope className="h-3.5 w-3.5" />,
    'RCT-backed': <Beaker className="h-3.5 w-3.5" />,
    'Meta-analysis': <TrendingUp className="h-3.5 w-3.5" />,
    'Expert Consensus': <BookOpen className="h-3.5 w-3.5" />,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/80 to-cyan-50/60 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="h-6 w-6 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Clinical Knowledge Hub</h2>
        </div>
        <p className="text-slate-600 max-w-3xl">
          Evidence-based guidelines and protocols organized by condition, age group, specialty, and care level. Each protocol includes evidence grading, referenced studies, version control, and transparent citations.
        </p>
      </section>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <FileText className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Guidelines Available</p>
            <p className="text-2xl font-bold text-blue-700">{guidelines.length}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <BookMarked className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Bookmarked</p>
            <p className="text-2xl font-bold text-blue-700">{bookmarkedIds.size}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Users className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Specialties</p>
            <p className="text-2xl font-bold text-blue-700">{specialties.length}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <TrendingUp className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Evidence Grade A</p>
            <p className="text-2xl font-bold text-blue-700">
              {guidelines.filter((g) => g.evidenceLevel === 'Grade A').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="border-blue-100 bg-white/95 shadow-md">
        <CardHeader>
          <CardTitle>Search & Filter Protocols</CardTitle>
          <CardDescription>Find evidence-based guidelines by specialty, age group, and care setting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search guidelines by title, condition, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="condition-filter" className="text-sm font-medium">
                Condition
              </Label>
              <Select value={conditionFilter} onValueChange={setConditionFilter}>
                <SelectTrigger id="condition-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Conditions</SelectItem>
                  {conditions.map((condition) => (
                    <SelectItem key={condition} value={condition}>
                      {condition}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age-filter" className="text-sm font-medium">
                Age Group
              </Label>
              <Select value={ageGroupFilter} onValueChange={setAgeGroupFilter}>
                <SelectTrigger id="age-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Age Groups</SelectItem>
                  {ageGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialty-filter" className="text-sm font-medium">
                Specialty
              </Label>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger id="specialty-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="care-level-filter" className="text-sm font-medium">
                Care Level
              </Label>
              <Select value={careLevelFilter} onValueChange={setCareLevelFilter}>
                <SelectTrigger id="care-level-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Settings</SelectItem>
                  {careLevels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guidelines Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {filteredGuidelines.map((guideline) => (
          <Card key={guideline.id} className="border-blue-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2">{guideline.title}</CardTitle>
                  <p className="text-sm text-slate-600 line-clamp-2">{guideline.summary}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleBookmark(guideline.id)}
                  className="flex-shrink-0"
                >
                  <BookMarked
                    className={`h-5 w-5 ${bookmarkedIds.has(guideline.id) ? 'fill-blue-500 text-blue-500' : 'text-slate-400'}`}
                  />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Evidence Badge and Tags */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={`${evidenceBadgeClass(guideline.evidenceLevel)} font-semibold`}>
                    {guideline.evidenceLevel}
                  </Badge>
                  {guideline.evidenceTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="flex items-center gap-1 text-xs bg-slate-50"
                    >
                      {evidenceTagIcons[tag as keyof typeof evidenceTagIcons]}
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">
                  <p className="text-slate-500 text-xs font-medium">Condition</p>
                  <p className="font-semibold text-slate-900">{guideline.condition}</p>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <p className="text-slate-500 text-xs font-medium">Age Group</p>
                  <p className="font-semibold text-slate-900">{guideline.ageGroup}</p>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <p className="text-slate-500 text-xs font-medium">Specialty</p>
                  <p className="font-semibold text-slate-900">{guideline.specialty}</p>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <p className="text-slate-500 text-xs font-medium">Care Level</p>
                  <p className="font-semibold text-slate-900">{guideline.careLevel}</p>
                </div>
              </div>

              {/* Version and Last Updated */}
              <div className="flex items-center gap-4 text-xs text-slate-600 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  Version {guideline.version}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Updated {guideline.updatedAt}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {guideline.readTime}
                </div>
              </div>

              {/* Referenced Studies Section */}
              {guideline.studies.length > 0 && (
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-700 mb-2">Referenced Studies ({guideline.studies.length})</p>
                  <div className="space-y-2">
                    {guideline.studies.map((study, idx) => (
                      <a
                        key={idx}
                        href={study.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 p-2 rounded bg-blue-50 hover:bg-blue-100 transition-colors text-xs"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-900 line-clamp-1">{study.title}</p>
                          <p className="text-slate-600 text-xs">{study.journal}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-slate-200">
                <Button
                  asChild
                  size="sm"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <a href={guideline.protocolPdf} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 mr-1" />
                    Full Protocol (PDF)
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  asChild
                >
                  <a href={guideline.protocolPdf} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View Online
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results State */}
      {filteredGuidelines.length === 0 && (
        <Card className="border-slate-200 bg-slate-50">
          <CardContent className="pt-6 text-center">
            <p className="text-slate-600 mb-2">No guidelines match your filters.</p>
            <p className="text-sm text-slate-500">Try adjusting your search criteria or filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
