import { useState, useMemo } from 'react';
import {
  Users,
  MessageCircle,
  HelpCircle,
  Vote,
  FileText,
  Calendar,
  Search,
  Shield,
  BadgeCheck,
  ExternalLink,
  Clock,
  TrendingUp,
  Video,
  BookOpen,
  DollarSign,
  Lock,
  EyeOff,
  UserCheck,
  ThumbsUp,
  MessageSquare,
  Eye,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type {
  ProfessionalProfile,
  ClinicalInteraction,
  ExpertEvent,
  ClinicalNetwork,
  InteractionType,
} from '@/types/healthcare-portal.types';

interface ClinicalCollaborationNetworkProps {
  network?: Partial<ClinicalNetwork>;
  professionals?: ProfessionalProfile[];
  interactions?: ClinicalInteraction[];
  events?: ExpertEvent[];
}

// Sample data for demonstration
const sampleProfessionals: ProfessionalProfile[] = [
  {
    id: 'prof-1',
    name: 'Dr. A. Menon',
    title: 'Senior Consultant',
    specialty: 'Endocrinology',
    yearsOfExperience: 12,
    researchAreas: ['Diabetes remission', 'CGM-guided nutrition'],
    credentials: ['MD', 'FACE', 'CDE'],
    verified: true,
    avatarUrl: '',
    bio: 'Leading expert in diabetes management and continuous glucose monitoring guided nutrition therapy.',
    institutions: ['Apollo Hospitals', 'AIIMS'],
  },
  {
    id: 'prof-2',
    name: 'Dr. L. Hart',
    title: 'Director of Cardiology',
    specialty: 'Cardiology',
    yearsOfExperience: 15,
    researchAreas: ['Sodium reduction outcomes', 'Cardio-metabolic diets'],
    credentials: ['MD', 'FACC', 'FSCAI'],
    verified: true,
    avatarUrl: '',
    bio: 'Pioneer in hypertension management and DASH diet implementation in clinical practice.',
    institutions: ['Mayo Clinic', 'Johns Hopkins'],
  },
  {
    id: 'prof-3',
    name: 'Dr. R. Kapoor',
    title: 'Chief Physician',
    specialty: 'Oncology',
    yearsOfExperience: 10,
    researchAreas: ['Cancer cachexia', 'Nutrition risk screening'],
    credentials: ['MD', 'DM', 'Fellowship'],
    verified: true,
    avatarUrl: '',
    bio: 'Specialized in oncology nutrition and managing cancer-related cachexia.',
    institutions: ['Tata Memorial Hospital'],
  },
  {
    id: 'prof-4',
    name: 'Dr. N. Iyer',
    title: 'Consultant Pediatrician',
    specialty: 'Pediatric',
    yearsOfExperience: 9,
    researchAreas: ['Pediatric obesity', 'Family-based counseling'],
    credentials: ['MD', 'DCH', 'Fellowship'],
    verified: true,
    avatarUrl: '',
    bio: 'Expert in childhood obesity management and family-centered nutritional counseling.',
    institutions: ["Children's Hospital"],
  },
  {
    id: 'prof-5',
    name: 'Dr. S. Chen',
    title: 'Nephrology Specialist',
    specialty: 'Nephrology',
    yearsOfExperience: 8,
    researchAreas: ['CKD progression', 'Renal nutrition protocols'],
    credentials: ['MD', 'DM', 'FASN'],
    verified: true,
    avatarUrl: '',
    bio: 'Focuses on dietary interventions for chronic kidney disease progression.',
    institutions: ['Stanford Medical Center'],
  },
];

const sampleInteractions: ClinicalInteraction[] = [
  {
    id: 'int-1',
    type: 'Case Discussion',
    title: 'Challenging Type 2 Diabetes with Insulin Resistance',
    description: 'Seeking advice on a 58-year-old patient with poorly controlled T2D despite maximum oral therapy. A1C at 9.2%.',
    author: sampleProfessionals[0],
    createdAt: '2026-03-01T10:30:00',
    updatedAt: '2026-03-02T14:20:00',
    responses: 8,
    views: 145,
    deIdentified: true,
    tags: ['Diabetes', 'Insulin Resistance', 'Case Management'],
  },
  {
    id: 'int-2',
    type: 'Clinical Dilemma',
    title: 'Managing Hyperkalemia in CKD Stage 4 Patient',
    description: 'Patient on ACE inhibitors developing recurrent hyperkalemia (K+ 5.8-6.2). Need guidance on balancing RAAS blockade benefits vs. potassium management.',
    author: sampleProfessionals[4],
    createdAt: '2026-03-02T08:15:00',
    updatedAt: '2026-03-02T16:45:00',
    responses: 12,
    views: 203,
    deIdentified: true,
    tags: ['CKD', 'Hyperkalemia', 'Nephrology'],
  },
  {
    id: 'int-3',
    type: 'Poll',
    title: 'Preferred First-Line Therapy for Newly Diagnosed T2D',
    description: 'What is your preferred initial pharmacological approach for a newly diagnosed Type 2 Diabetes patient with BMI 32?',
    author: sampleProfessionals[1],
    createdAt: '2026-03-01T15:00:00',
    updatedAt: '2026-03-02T12:00:00',
    responses: 45,
    views: 312,
    deIdentified: false,
    tags: ['Diabetes', 'Treatment Protocol', 'Poll'],
  },
  {
    id: 'int-4',
    type: 'Q&A',
    title: 'Protein Intake Recommendations for Dialysis Patients',
    description: 'What are the current evidence-based recommendations for protein intake in hemodialysis patients? Looking for practical guidance.',
    author: sampleProfessionals[4],
    createdAt: '2026-02-28T09:00:00',
    updatedAt: '2026-03-01T11:30:00',
    responses: 6,
    views: 89,
    deIdentified: true,
    tags: ['Renal Nutrition', 'Hemodialysis', 'Protein'],
  },
  {
    id: 'int-5',
    type: 'Research Collaboration',
    title: 'Multi-Center Study on Mediterranean Diet in PCOS',
    description: 'Looking for collaborators for a multi-center RCT evaluating Mediterranean diet effects on insulin resistance in PCOS patients.',
    author: sampleProfessionals[0],
    createdAt: '2026-02-25T14:00:00',
    updatedAt: '2026-03-01T10:00:00',
    responses: 4,
    views: 76,
    deIdentified: false,
    tags: ['PCOS', 'Research', 'Mediterranean Diet'],
  },
];

const sampleEvents: ExpertEvent[] = [
  {
    id: 'evt-1',
    title: 'Monthly Expert AMA: Advances in Continuous Glucose Monitoring',
    description: 'Join Dr. A. Menon for an hour-long session on latest CGM technologies and their clinical applications.',
    type: 'Monthly Expert AMA',
    speaker: 'Dr. A. Menon',
    date: '2026-03-15',
    time: '14:00 - 15:00 IST',
    registrationUrl: '#',
    attendees: 89,
  },
  {
    id: 'evt-2',
    title: 'Journal Club: Recent Breakthroughs in Obesity Treatment',
    description: 'Discussion of latest research on GLP-1 agonists and lifestyle interventions for sustainable weight management.',
    type: 'Journal Club',
    speaker: 'Dr. R. Patel',
    date: '2026-03-20',
    time: '16:00 - 17:30 IST',
    registrationUrl: '#',
    attendees: 56,
  },
  {
    id: 'evt-3',
    title: 'International Conference on Clinical Nutrition 2026',
    description: 'Annual conference featuring latest guidelines and research in clinical nutrition practice.',
    type: 'Conference',
    speaker: 'Multiple Speakers',
    date: '2026-04-05',
    time: 'All Day',
    registrationUrl: '#',
    attendees: 450,
  },
  {
    id: 'evt-4',
    title: 'Research Funding Opportunity: NIH Nutrition Research Grants',
    description: 'New funding round for nutrition-related research projects. Application deadline approaching.',
    type: 'Research Funding',
    date: '2026-03-10',
    registrationUrl: '#',
  },
];

const defaultNetworkStats: ClinicalNetwork = {
  totalMembers: 2847,
  activeDiscussions: 156,
  monthlyAMAs: 4,
  journalClubs: 8,
  researchFundingAlerts: 12,
  hipaaCompliant: true,
};

export function ClinicalCollaborationNetwork({
  network,
  professionals = sampleProfessionals,
  interactions = sampleInteractions,
  events = sampleEvents,
}: ClinicalCollaborationNetworkProps) {
  const [activeTab, setActiveTab] = useState('discussions');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');

  const networkStats = { ...defaultNetworkStats, ...network };

  // Extract unique filter options
  const interactionTypes = useMemo(
    () => Array.from(new Set(interactions.map((i) => i.type))),
    [interactions],
  );
  const specialties = useMemo(
    () => Array.from(new Set(professionals.map((p) => p.specialty))),
    [professionals],
  );

  // Filter interactions
  const filteredInteractions = useMemo(() => {
    return interactions.filter((interaction) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        interaction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        interaction.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'all' || interaction.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [interactions, searchQuery, typeFilter]);

  // Filter professionals
  const filteredProfessionals = useMemo(() => {
    return professionals.filter((prof) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        prof.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prof.researchAreas.some((area: string) => area.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesSpecialty = specialtyFilter === 'all' || prof.specialty === specialtyFilter;
      return matchesSearch && matchesSpecialty;
    });
  }, [professionals, searchQuery, specialtyFilter]);

  const getInteractionIcon = (type: InteractionType) => {
    switch (type) {
      case 'Case Discussion':
        return <MessageCircle className="h-4 w-4" />;
      case 'Clinical Dilemma':
        return <HelpCircle className="h-4 w-4" />;
      case 'Poll':
        return <Vote className="h-4 w-4" />;
      case 'Research Collaboration':
        return <FileText className="h-4 w-4" />;
      case 'Q&A':
        return <HelpCircle className="h-4 w-4" />;
      default:
        return <MessageCircle className="h-4 w-4" />;
    }
  };

  const getInteractionColor = (type: InteractionType) => {
    switch (type) {
      case 'Case Discussion':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Clinical Dilemma':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Poll':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Research Collaboration':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Q&A':
        return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Monthly Expert AMA':
        return <Video className="h-4 w-4" />;
      case 'Journal Club':
        return <BookOpen className="h-4 w-4" />;
      case 'Conference':
        return <Calendar className="h-4 w-4" />;
      case 'Research Funding':
        return <DollarSign className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'Monthly Expert AMA':
        return 'border-blue-200 bg-blue-50';
      case 'Journal Club':
        return 'border-emerald-200 bg-emerald-50';
      case 'Conference':
        return 'border-purple-200 bg-purple-50';
      case 'Research Funding':
        return 'border-amber-200 bg-amber-50';
      default:
        return 'border-slate-200 bg-slate-50';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatDate(dateString);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/80 to-cyan-50/60 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <Users className="h-6 w-6 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Clinical Collaboration Network</h2>
        </div>
        <p className="text-slate-600 max-w-3xl">
          Connect with verified healthcare professionals, discuss clinical cases, participate in expert sessions, and collaborate on research. All discussions are HIPAA-compliant with de-identified case sharing.
        </p>
        <div className="flex items-center gap-2 mt-4">
          <Shield className="h-4 w-4 text-emerald-600" />
          <span className="text-sm text-emerald-700 font-medium">HIPAA-Compliant Platform</span>
          <BadgeCheck className="h-4 w-4 text-blue-600 ml-3" />
          <span className="text-sm text-blue-700">Verified Professionals Only</span>
        </div>
      </section>

      {/* Network Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Users className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Total Members</p>
            <p className="text-2xl font-bold text-blue-700">{networkStats.totalMembers.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <MessageCircle className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Active Discussions</p>
            <p className="text-2xl font-bold text-blue-700">{networkStats.activeDiscussions}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Video className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Monthly AMAs</p>
            <p className="text-2xl font-bold text-blue-700">{networkStats.monthlyAMAs}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <BookOpen className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Journal Clubs</p>
            <p className="text-2xl font-bold text-blue-700">{networkStats.journalClubs}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <DollarSign className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Funding Alerts</p>
            <p className="text-2xl font-bold text-blue-700">{networkStats.researchFundingAlerts}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <BadgeCheck className="h-5 w-5 text-emerald-600 mb-2" />
            <p className="text-sm text-slate-500">Verified</p>
            <p className="text-2xl font-bold text-emerald-600">100%</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="professionals">Professionals</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
        </TabsList>

        {/* Discussions Tab */}
        <TabsContent value="discussions" className="space-y-4">
          {/* Search and Filters */}
          <Card className="border-blue-100 bg-white/95 shadow-md">
            <CardHeader>
              <CardTitle>Clinical Discussions</CardTitle>
              <CardDescription>Engage in case discussions, clinical dilemmas, polls, and Q&A</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Discussion Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {interactionTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Discussions List */}
          <div className="space-y-4">
            {filteredInteractions.map((interaction) => (
              <Card
                key={interaction.id}
                className="border-blue-100 hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getInteractionColor(interaction.type)}>
                          {getInteractionIcon(interaction.type)}
                          <span className="ml-1">{interaction.type}</span>
                        </Badge>
                        {interaction.deIdentified && (
                          <Badge variant="outline" className="text-xs bg-slate-50">
                            <EyeOff className="h-3 w-3 mr-1" />
                            De-identified
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{interaction.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600 line-clamp-2">{interaction.description}</p>

                  {/* Tags */}
                  {interaction.tags && (
                    <div className="flex flex-wrap gap-1">
                      {interaction.tags.map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-xs bg-slate-50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-700 font-semibold">
                        {interaction.author.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">
                        {interaction.author.name}
                        {interaction.author.verified && (
                          <BadgeCheck className="h-3.5 w-3.5 inline-block ml-1 text-blue-600" />
                        )}
                      </p>
                      <p className="text-xs text-slate-500">
                        {interaction.author.specialty} • {interaction.author.yearsOfExperience} years exp.
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-3.5 w-3.5" />
                        {interaction.responses}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {interaction.views}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {getTimeAgo(interaction.createdAt)}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Join Discussion
                    </Button>
                    <Button size="sm" variant="outline">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      Helpful
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredInteractions.length === 0 && (
            <Card className="border-slate-200 bg-slate-50">
              <CardContent className="pt-6 text-center">
                <MessageCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600">No discussions match your filters.</p>
                <p className="text-sm text-slate-500">Try adjusting your search criteria.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Professionals Tab */}
        <TabsContent value="professionals" className="space-y-4">
          <Card className="border-blue-100 bg-white/95 shadow-md">
            <CardHeader>
              <CardTitle>Verified Professionals</CardTitle>
              <CardDescription>Connect with specialists across various disciplines</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Search by name or research area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Specialty" />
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
            </CardContent>
          </Card>

          {/* Professionals Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProfessionals.map((prof) => (
              <Card key={prof.id} className="border-blue-100 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-700 font-bold text-xl">{prof.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <CardTitle className="text-base">{prof.name}</CardTitle>
                        {prof.verified && (
                          <BadgeCheck className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-slate-600">{prof.title}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {prof.specialty}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-slate-600 line-clamp-2">{prof.bio}</p>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-700">Research Areas</p>
                    <div className="flex flex-wrap gap-1">
                      {prof.researchAreas.map((area: string) => (
                        <Badge key={area} variant="outline" className="text-xs bg-blue-50">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-200">
                    <div className="flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {prof.yearsOfExperience} years
                    </div>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Star className="h-3.5 w-3.5" />
                      {prof.credentials?.join(', ')}
                    </div>
                  </div>

                  <Button size="sm" variant="outline" className="w-full">
                    <UserCheck className="h-4 w-4 mr-1" />
                    Connect
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Upcoming Events */}
            <Card className="border-blue-100 bg-white/95">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-700" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>Expert sessions, journal clubs, and conferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {events.filter((e) => e.type !== 'Research Funding').map((event) => (
                  <div
                    key={event.id}
                    className={`p-3 rounded border ${getEventColor(event.type)}`}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`p-1.5 rounded ${getEventColor(event.type)}`}>
                        {getEventIcon(event.type)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-slate-900">{event.title}</p>
                        <p className="text-xs text-slate-600 mt-1">{event.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/50">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Calendar className="h-3.5 w-3.5" />
                        {event.date}
                        {event.time && (
                          <>
                            <span className="text-slate-400">•</span>
                            <Clock className="h-3.5 w-3.5" />
                            {event.time}
                          </>
                        )}
                      </div>
                      {event.attendees && (
                        <Badge variant="outline" className="text-xs">
                          {event.attendees} attending
                        </Badge>
                      )}
                    </div>
                    <Button size="sm" className="w-full mt-2 bg-blue-600 hover:bg-blue-700">
                      <ExternalLink className="h-3.5 w-3.5 mr-1" />
                      Register
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Research Funding */}
            <Card className="border-amber-100 bg-amber-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-amber-700" />
                  Research Funding Alerts
                </CardTitle>
                <CardDescription>Latest funding opportunities for clinical research</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {events
                  .filter((e) => e.type === 'Research Funding')
                  .map((event) => (
                    <div
                      key={event.id}
                      className="p-3 rounded border border-amber-200 bg-white"
                    >
                      <p className="font-semibold text-sm text-slate-900">{event.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{event.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="h-3.5 w-3.5" />
                          {event.date}
                        </div>
                        <Button size="sm" variant="outline" className="text-xs">
                          <ExternalLink className="h-3.5 w-3.5 mr-1" />
                          Apply
                        </Button>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Guidelines Tab */}
        <TabsContent value="guidelines" className="space-y-4">
          <Card className="border-blue-100 bg-white/95">
            <CardHeader>
              <CardTitle>Privacy & Compliance Guidelines</CardTitle>
              <CardDescription>HIPAA-safe discussion practices for healthcare professionals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-5 w-5 text-emerald-700" />
                  <p className="font-semibold text-emerald-800">Platform Compliance Status</p>
                </div>
                <p className="text-sm text-emerald-700">
                  This network is fully HIPAA-compliant with end-to-end encryption and secure data handling.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900">Discussion Guidelines</h4>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="p-3 rounded bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <EyeOff className="h-4 w-4 text-blue-600" />
                      <p className="font-medium text-sm text-slate-900">De-identify Cases</p>
                    </div>
                    <p className="text-xs text-slate-600">
                      Always remove patient identifiers (names, DOB, MRN, addresses) before sharing case details.
                    </p>
                  </div>
                  <div className="p-3 rounded bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Lock className="h-4 w-4 text-blue-600" />
                      <p className="font-medium text-sm text-slate-900">Secure Sharing</p>
                    </div>
                    <p className="text-xs text-slate-600">
                      Use the built-in de-identification tools when posting clinical cases for discussion.
                    </p>
                  </div>
                  <div className="p-3 rounded bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <UserCheck className="h-4 w-4 text-blue-600" />
                      <p className="font-medium text-sm text-slate-900">Verified Professionals</p>
                    </div>
                    <p className="text-xs text-slate-600">
                      Only verified healthcare professionals with valid credentials can participate.
                    </p>
                  </div>
                  <div className="p-3 rounded bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <p className="font-medium text-sm text-slate-900">Professional Moderation</p>
                    </div>
                    <p className="text-xs text-slate-600">
                      All discussions are moderated by experienced healthcare professionals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h4 className="font-semibold text-slate-900 mb-2">Quick Tips</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Use general terms like "patient in their 50s" instead of specific ages with names</li>
                  <li>• Reference institutions generically (e.g., "a suburban hospital" instead of specific name)</li>
                  <li>• Remove or generalize any details that could indirectly identify a patient</li>
                  <li>• When in doubt, use the de-identification checklist before posting</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
