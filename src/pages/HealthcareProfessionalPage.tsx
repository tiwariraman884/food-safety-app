import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BadgeCheck,
  Bell,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Brain,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Droplets,
  FileCheck,
  FileText,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  LineChart,
  Megaphone,
  MessageCircle,
  Microscope,
  PenSquare,
  Pill,
  PlayCircle,
  QrCode,
  Search,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type EvidenceLevel = 'Grade A' | 'Grade B' | 'Grade C';
type EvidenceTag = 'Systematic Review' | 'RCT-backed' | 'Meta-analysis' | 'Expert Consensus';

interface Guideline {
  id: string;
  title: string;
  condition: string;
  ageGroup: string;
  specialty: string;
  careLevel: string;
  summary: string;
  protocolPdf: string;
  evidenceLevel: EvidenceLevel;
  evidenceTags: EvidenceTag[];
  version: string;
  readTime: string;
  updatedAt: string;
  studies: Array<{ title: string; journal: string; url: string }>;
}

interface ToolkitResource {
  id: string;
  title: string;
  diseaseType: string;
  literacyLevel: 'Basic' | 'Intermediate' | 'Advanced';
  language: string;
  dietType: string;
  pdfUrl: string;
  docxUrl: string;
  qrUrl: string;
  infographicUrl: string;
  mealTemplateUrl: string;
  portionChartUrl: string;
  foodExchangeUrl: string;
}

interface LearningTrack {
  id: string;
  title: string;
  credits: number;
  completion: number;
  renewalDeadline: string;
  accreditation: string;
  certificateId: string;
  modules: string[];
}

interface ProfessionalProfile {
  name: string;
  specialty: string;
  yearsOfExperience: number;
  researchAreas: string[];
}

interface ClinicalTool {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
}

const BOOKMARKS_STORAGE_KEY = 'hcp_guideline_bookmarks_v2';

const guidelines: Guideline[] = [
  {
    id: 'gl-diabetes-adult-primary',
    title: 'Diabetes Nutrition Management Protocol',
    condition: 'Diabetes',
    ageGroup: 'Adult',
    specialty: 'Endocrinology',
    careLevel: 'Primary Care',
    summary:
      'Practical carb distribution strategy, medication-aligned meal sequencing, and glucose trend review checkpoints for outpatient workflows.',
    protocolPdf: 'https://www.diabetes.org.uk/resources-s3/2023-01/Nutrition-guideline.pdf',
    evidenceLevel: 'Grade A',
    evidenceTags: ['RCT-backed', 'Meta-analysis'],
    version: 'v4.0',
    readTime: '2-min read',
    updatedAt: '2026-01-21',
    studies: [
      {
        title: 'Medical Nutrition Therapy in Diabetes Care',
        journal: 'Diabetes Care',
        url: 'https://doi.org/10.2337/dci23-0014',
      },
      {
        title: 'Low-GI Patterns in Type 2 Diabetes',
        journal: 'Nutrients',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32682677/',
      },
    ],
  },
  {
    id: 'gl-ckd-geriatric-hospital',
    title: 'CKD Stages 3-5 Renal Nutrition Pathway',
    condition: 'CKD',
    ageGroup: 'Geriatric',
    specialty: 'Nephrology',
    careLevel: 'Hospital',
    summary:
      'Protein-energy balancing with sodium, potassium, and phosphorus controls; includes dialysis and non-dialysis flowcharts.',
    protocolPdf: 'https://www.kidney.org/sites/default/files/KDOQI-Nutrition-Guideline.pdf',
    evidenceLevel: 'Grade A',
    evidenceTags: ['Systematic Review', 'Expert Consensus'],
    version: 'v3.3',
    readTime: '2-min read',
    updatedAt: '2025-12-04',
    studies: [
      {
        title: 'KDOQI Clinical Practice Guideline for Nutrition in CKD',
        journal: 'American Journal of Kidney Diseases',
        url: 'https://www.ajkd.org/article/S0272-6386(20)30726-5/fulltext',
      },
      {
        title: 'Energy and Protein Targets in CKD',
        journal: 'Journal of Renal Nutrition',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31952863/',
      },
    ],
  },
  {
    id: 'gl-obesity-adult-primary',
    title: 'Obesity Medical Nutrition Therapy Framework',
    condition: 'Obesity',
    ageGroup: 'Adult',
    specialty: 'Endocrinology',
    careLevel: 'Primary Care',
    summary:
      'Behavior-first treatment model for sustained weight reduction with satiety-based meal design and relapse prevention checkpoints.',
    protocolPdf: 'https://www.who.int/publications/i/item/9789240032098',
    evidenceLevel: 'Grade B',
    evidenceTags: ['Meta-analysis', 'Expert Consensus'],
    version: 'v2.5',
    readTime: '2-min read',
    updatedAt: '2025-10-12',
    studies: [
      {
        title: 'Dietary Interventions and Weight Loss Outcomes',
        journal: 'JAMA',
        url: 'https://pubmed.ncbi.nlm.nih.gov/32129896/',
      },
      {
        title: 'Long-term Weight Management Meta-analysis',
        journal: 'The Lancet',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33275950/',
      },
    ],
  },
  {
    id: 'gl-pcos-adult-primary',
    title: 'PCOS Metabolic Nutrition Protocol',
    condition: 'PCOS',
    ageGroup: 'Adult',
    specialty: 'Endocrinology',
    careLevel: 'Primary Care',
    summary:
      'Insulin-resistance-focused dietary planning with fiber-forward plates, symptom tracking, and adherence counseling scripts.',
    protocolPdf: 'https://www.monash.edu/medicine/sphpm/mchri/pcos/guideline',
    evidenceLevel: 'Grade B',
    evidenceTags: ['Meta-analysis', 'Expert Consensus'],
    version: 'v2.2',
    readTime: '2-min read',
    updatedAt: '2025-11-14',
    studies: [
      {
        title: 'Lifestyle and Nutrition Interventions in PCOS',
        journal: 'Nutrients',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37613258/',
      },
      {
        title: 'Dietary Patterns and PCOS Outcomes',
        journal: 'Clinical Endocrinology',
        url: 'https://pubmed.ncbi.nlm.nih.gov/35912851/',
      },
    ],
  },
  {
    id: 'gl-hypertension-pediatric-icu',
    title: 'Hypertension Sodium Stewardship in Critical Care',
    condition: 'Hypertension',
    ageGroup: 'Pediatric',
    specialty: 'Cardiology',
    careLevel: 'ICU',
    summary:
      'Rapid sodium load assessment protocol for acute care settings with fluid strategy checkpoints and escalation guidance.',
    protocolPdf: 'https://www.heart.org/-/media/files/health-topics/high-blood-pressure/dash-eating-plan.pdf',
    evidenceLevel: 'Grade C',
    evidenceTags: ['Systematic Review', 'RCT-backed'],
    version: 'v1.8',
    readTime: '2-min read',
    updatedAt: '2026-02-03',
    studies: [
      {
        title: 'DASH-Sodium Trial',
        journal: 'The New England Journal of Medicine',
        url: 'https://www.nejm.org/doi/full/10.1056/NEJM200101043440101',
      },
      {
        title: 'Dietary Sodium and BP Outcomes',
        journal: 'Cochrane Database',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34626229/',
      },
    ],
  },
];

const toolkitResources: ToolkitResource[] = [
  {
    id: 'tk-diabetes-basic-en',
    title: 'Diabetes Starter Counseling Kit',
    diseaseType: 'Diabetes',
    literacyLevel: 'Basic',
    language: 'English',
    dietType: 'Diabetic',
    pdfUrl: 'https://www.cdc.gov/diabetes/pdfs/managing/Diabetes-Meal-Planning.pdf',
    docxUrl: 'https://example.com/toolkits/diabetes-starter.docx',
    qrUrl: 'https://example.com/toolkits/diabetes-starter-qr',
    infographicUrl: 'https://example.com/toolkits/diabetes-starter-infographic',
    mealTemplateUrl: 'https://example.com/toolkits/diabetes-starter-7day',
    portionChartUrl: 'https://example.com/toolkits/diabetes-starter-portions',
    foodExchangeUrl: 'https://example.com/toolkits/diabetes-starter-exchange',
  },
  {
    id: 'tk-renal-intermediate-hi',
    title: 'Renal Low-Sodium Education Pack',
    diseaseType: 'CKD',
    literacyLevel: 'Intermediate',
    language: 'Hindi',
    dietType: 'Renal',
    pdfUrl: 'https://www.kidney.org/sites/default/files/02-10-4003_hbb_renal_diet.pdf',
    docxUrl: 'https://example.com/toolkits/renal-pack.docx',
    qrUrl: 'https://example.com/toolkits/renal-pack-qr',
    infographicUrl: 'https://example.com/toolkits/renal-pack-infographic',
    mealTemplateUrl: 'https://example.com/toolkits/renal-pack-7day',
    portionChartUrl: 'https://example.com/toolkits/renal-pack-portions',
    foodExchangeUrl: 'https://example.com/toolkits/renal-pack-exchange',
  },
  {
    id: 'tk-hypertension-advanced-en',
    title: 'Hypertension DASH Communication Bundle',
    diseaseType: 'Hypertension',
    literacyLevel: 'Advanced',
    language: 'English',
    dietType: 'Low Sodium',
    pdfUrl: 'https://www.nhlbi.nih.gov/sites/default/files/media/docs/DASH_eating_plan.pdf',
    docxUrl: 'https://example.com/toolkits/dash-bundle.docx',
    qrUrl: 'https://example.com/toolkits/dash-bundle-qr',
    infographicUrl: 'https://example.com/toolkits/dash-bundle-infographic',
    mealTemplateUrl: 'https://example.com/toolkits/dash-bundle-7day',
    portionChartUrl: 'https://example.com/toolkits/dash-bundle-portions',
    foodExchangeUrl: 'https://example.com/toolkits/dash-bundle-exchange',
  },
  {
    id: 'tk-pcos-basic-en',
    title: 'PCOS Daily Plate Visual Toolkit',
    diseaseType: 'PCOS',
    literacyLevel: 'Basic',
    language: 'English',
    dietType: 'High Protein',
    pdfUrl: 'https://example.com/toolkits/pcos-plate.pdf',
    docxUrl: 'https://example.com/toolkits/pcos-plate.docx',
    qrUrl: 'https://example.com/toolkits/pcos-plate-qr',
    infographicUrl: 'https://example.com/toolkits/pcos-plate-infographic',
    mealTemplateUrl: 'https://example.com/toolkits/pcos-plate-7day',
    portionChartUrl: 'https://example.com/toolkits/pcos-plate-portions',
    foodExchangeUrl: 'https://example.com/toolkits/pcos-plate-exchange',
  },
];

const learningTracks: LearningTrack[] = [
  {
    id: 'lt-clinical-nutrition',
    title: 'Clinical Nutrition Certification',
    credits: 24,
    completion: 68,
    renewalDeadline: '2026-11-15',
    accreditation: 'CPE Accredited',
    certificateId: 'CNC-2026-0142',
    modules: ['Pre-test', 'Live Webinar', 'Case Study Module', 'Post-test', 'Downloadable Slides'],
  },
  {
    id: 'lt-diabetes-advanced',
    title: 'Diabetes Management Advanced Program',
    credits: 18,
    completion: 42,
    renewalDeadline: '2026-09-30',
    accreditation: 'CME/CPE Eligible',
    certificateId: 'DMA-2026-0191',
    modules: ['Pre-test', 'Live Webinar', 'Case Study Module', 'Post-test', 'LinkedIn Badge Pack'],
  },
  {
    id: 'lt-sports-specialist',
    title: 'Sports Nutrition Specialist Track',
    credits: 16,
    completion: 80,
    renewalDeadline: '2026-10-21',
    accreditation: 'Sports Dietetics Board Ready',
    certificateId: 'SNS-2026-0087',
    modules: ['Pre-test', 'Live Webinar', 'Case Study Module', 'Post-test', 'QR-verifiable Credential'],
  },
  {
    id: 'lt-renal-expert',
    title: 'Renal Nutrition Expert Track',
    credits: 20,
    completion: 55,
    renewalDeadline: '2026-12-05',
    accreditation: 'Hospital Credential Ready',
    certificateId: 'RNE-2026-0108',
    modules: ['Pre-test', 'Live Webinar', 'Case Study Module', 'Post-test', 'Downloadable Slides'],
  },
];

const professionalProfiles: ProfessionalProfile[] = [
  {
    name: 'Dr. A. Menon',
    specialty: 'Endocrinology',
    yearsOfExperience: 12,
    researchAreas: ['Diabetes remission', 'CGM-guided nutrition'],
  },
  {
    name: 'Dr. L. Hart',
    specialty: 'Cardiology',
    yearsOfExperience: 15,
    researchAreas: ['Sodium reduction outcomes', 'Cardio-metabolic diets'],
  },
  {
    name: 'Dr. R. Kapoor',
    specialty: 'Oncology Nutrition',
    yearsOfExperience: 10,
    researchAreas: ['Cancer cachexia', 'Nutrition risk screening'],
  },
  {
    name: 'Dr. N. Iyer',
    specialty: 'Pediatric Nutrition',
    yearsOfExperience: 9,
    researchAreas: ['Pediatric obesity', 'Family-based counseling'],
  },
];

const interactionBoards = [
  'Case Discussion Forum',
  'Clinical Dilemma Board',
  'Peer Polls',
  'Research Collaboration Section',
  'Q&A Threads',
];

const collaborationPrograms = [
  'Monthly Expert AMA',
  'Journal Club (Live)',
  'Conference Announcements',
  'Research Funding Alerts',
];

const clinicalTools: ClinicalTool[] = [
  {
    id: 'tool-bmi',
    title: 'BMI Calculator',
    description: 'Rapid body mass index calculation for triage and follow-up plans.',
    icon: <Calculator className="h-5 w-5 text-blue-700" />,
    href: '/calculators',
  },
  {
    id: 'tool-bmr',
    title: 'BMR Calculator',
    description: 'Estimate baseline energy needs to personalize calorie prescription.',
    icon: <HeartPulse className="h-5 w-5 text-blue-700" />,
    href: '/calculators',
  },
  {
    id: 'tool-risk-screen',
    title: 'Nutrition Risk Screening Tool',
    description: 'Quick risk stratification for malnutrition and diet intervention urgency.',
    icon: <LineChart className="h-5 w-5 text-blue-700" />,
    href: '/healthcare-portal',
  },
  {
    id: 'tool-sodium',
    title: 'Sodium Intake Estimator',
    description: 'Estimate daily sodium exposure for hypertension and renal management.',
    icon: <Droplets className="h-5 w-5 text-blue-700" />,
    href: '/calculators',
  },
  {
    id: 'tool-drug-interaction',
    title: 'Drug-Nutrition Interaction Checker',
    description: 'Flag food-medication interactions and timing risks at point of care.',
    icon: <Pill className="h-5 w-5 text-blue-700" />,
    href: '/healthcare-portal',
  },
];

function evidenceBadgeClass(level: EvidenceLevel): string {
  if (level === 'Grade A') return 'border-emerald-300 bg-emerald-50 text-emerald-700';
  if (level === 'Grade B') return 'border-blue-300 bg-blue-50 text-blue-700';
  return 'border-amber-300 bg-amber-50 text-amber-700';
}

function evidenceTagIcon(tag: EvidenceTag): ReactNode {
  if (tag === 'Systematic Review') return <Microscope className="h-3.5 w-3.5" />;
  if (tag === 'RCT-backed') return <FlaskConical className="h-3.5 w-3.5" />;
  if (tag === 'Meta-analysis') return <BookOpen className="h-3.5 w-3.5" />;
  return <Brain className="h-3.5 w-3.5" />;
}

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function generatePlanIdentifier(calories: string): string {
  const safeCalories = Number.parseInt(calories, 10);
  const calorieTag = Number.isFinite(safeCalories) ? safeCalories : 1800;
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `MEAL-${calorieTag}-${stamp}`;
}

export default function HealthcareProfessionalPage() {
  const [query, setQuery] = useState('');
  const [condition, setCondition] = useState('all');
  const [ageGroup, setAgeGroup] = useState('all');
  const [specialty, setSpecialty] = useState('all');
  const [careLevel, setCareLevel] = useState('all');

  const [resourceDisease, setResourceDisease] = useState('all');
  const [resourceLiteracy, setResourceLiteracy] = useState('all');
  const [resourceLanguage, setResourceLanguage] = useState('all');
  const [resourceDietType, setResourceDietType] = useState('all');

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [patientCalories, setPatientCalories] = useState('1800');
  const [clinicName, setClinicName] = useState('HealthBridge Clinic');
  const [clinicLogoUrl, setClinicLogoUrl] = useState('');
  const [doctorSignature, setDoctorSignature] = useState('Dr. Priya Sharma');
  const [generatedPlanId, setGeneratedPlanId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) setBookmarkedIds(parsed);
    } catch {
      // Ignore malformed local storage data.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  const conditionOptions = useMemo(() => Array.from(new Set(guidelines.map((item) => item.condition))), []);
  const ageOptions = useMemo(() => Array.from(new Set(guidelines.map((item) => item.ageGroup))), []);
  const specialtyOptions = useMemo(() => Array.from(new Set(guidelines.map((item) => item.specialty))), []);
  const careLevelOptions = useMemo(() => Array.from(new Set(guidelines.map((item) => item.careLevel))), []);

  const resourceDiseaseOptions = useMemo(() => Array.from(new Set(toolkitResources.map((item) => item.diseaseType))), []);
  const resourceLiteracyOptions = useMemo(
    () => Array.from(new Set(toolkitResources.map((item) => item.literacyLevel))),
    [],
  );
  const resourceLanguageOptions = useMemo(() => Array.from(new Set(toolkitResources.map((item) => item.language))), []);
  const resourceDietOptions = useMemo(() => Array.from(new Set(toolkitResources.map((item) => item.dietType))), []);

  const filteredGuidelines = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return guidelines.filter((item) => {
      const matchesQuery =
        normalized.length === 0 ||
        item.title.toLowerCase().includes(normalized) ||
        item.summary.toLowerCase().includes(normalized) ||
        item.condition.toLowerCase().includes(normalized);
      const matchesCondition = condition === 'all' || item.condition === condition;
      const matchesAge = ageGroup === 'all' || item.ageGroup === ageGroup;
      const matchesSpecialty = specialty === 'all' || item.specialty === specialty;
      const matchesCare = careLevel === 'all' || item.careLevel === careLevel;
      return matchesQuery && matchesCondition && matchesAge && matchesSpecialty && matchesCare;
    });
  }, [query, condition, ageGroup, specialty, careLevel]);

  const filteredToolkit = useMemo(
    () =>
      toolkitResources.filter((item) => {
        const diseaseOk = resourceDisease === 'all' || item.diseaseType === resourceDisease;
        const literacyOk = resourceLiteracy === 'all' || item.literacyLevel === resourceLiteracy;
        const languageOk = resourceLanguage === 'all' || item.language === resourceLanguage;
        const dietOk = resourceDietType === 'all' || item.dietType === resourceDietType;
        return diseaseOk && literacyOk && languageOk && dietOk;
      }),
    [resourceDisease, resourceLiteracy, resourceLanguage, resourceDietType],
  );

  const latestGuidelineUpdate = useMemo(() => {
    const sorted = [...guidelines].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return sorted[0]?.updatedAt ?? '2026-01-01';
  }, []);

  const creditsEarned = useMemo(
    () => learningTracks.reduce((sum, track) => sum + Math.round((track.credits * track.completion) / 100), 0),
    [],
  );
  const totalCredits = useMemo(() => learningTracks.reduce((sum, track) => sum + track.credits, 0), []);
  const pendingCertifications = useMemo(
    () => learningTracks.filter((track) => track.completion < 100).length,
    [],
  );
  const nextRenewal = useMemo(() => {
    const sorted = [...learningTracks].sort((a, b) => a.renewalDeadline.localeCompare(b.renewalDeadline));
    return sorted[0]?.renewalDeadline ?? '2026-12-01';
  }, []);

  const activityFeed = [
    `Bookmarks saved: ${bookmarkedIds.length}`,
    `Guidelines matching filters: ${filteredGuidelines.length}`,
    `Toolkit resources matching filters: ${filteredToolkit.length}`,
    `Credits progress: ${creditsEarned}/${totalCredits}`,
  ];

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/70">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-44 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-200/35 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-10 xl:py-14">
        <section className="mb-10 rounded-xl border border-blue-100 bg-white/90 p-6 shadow-lg backdrop-blur-sm xl:p-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                <Stethoscope className="h-3.5 w-3.5" />
                Hospital-grade clinical workspace
              </div>
              <h1 className="text-3xl font-bold text-slate-900 xl:text-4xl">Clinical Knowledge Hub</h1>
              <p className="mt-2 max-w-3xl text-slate-600">
                Evidence-tagged protocols, transparent citations, and profile-based workflows for condition-specific nutrition decisions.
              </p>
            </div>
            <Card className="border-blue-100 bg-blue-50/70 xl:min-w-[280px]">
              <CardContent className="pt-6">
                <p className="text-sm text-slate-600">Active profile</p>
                <p className="font-semibold text-slate-900">Adult Endocrinology · Primary Care</p>
                <p className="mt-2 text-xs text-slate-500">
                  Personalization is applied to filters, bookmarks, and education pack defaults.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <Card className="border-blue-100 bg-white/90">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">Guidelines Indexed</p>
              <p className="text-3xl font-bold text-blue-700">{guidelines.length}</p>
            </CardContent>
          </Card>
          <Card className="border-blue-100 bg-white/90">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">Clinical Tools</p>
              <p className="text-3xl font-bold text-blue-700">{clinicalTools.length}</p>
            </CardContent>
          </Card>
          <Card className="border-blue-100 bg-white/90">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">Bookmarked Protocols</p>
              <p className="text-3xl font-bold text-blue-700">{bookmarkedIds.length}</p>
            </CardContent>
          </Card>
          <Card className="border-blue-100 bg-white/90">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">Credits Earned</p>
              <p className="text-3xl font-bold text-blue-700">
                {creditsEarned}/{totalCredits}
              </p>
            </CardContent>
          </Card>
          <Card className="border-blue-100 bg-white/90">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">Latest Guideline Update</p>
              <p className="text-xl font-bold text-blue-700">{formatDate(latestGuidelineUpdate)}</p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <Card className="border-blue-100 bg-white/95 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl text-slate-900">
                <FileText className="h-6 w-6 text-blue-700" />
                Evidence-based guideline library
              </CardTitle>
              <CardDescription>
                Filter by condition, age group, specialty, and care level. Every protocol shows evidence grade, version history, and cited studies.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6 grid gap-3 lg:grid-cols-12">
                <div className="relative lg:col-span-4">
                  <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search condition or protocol..."
                    className="pl-9"
                  />
                </div>
                <Select value={condition} onValueChange={setCondition}>
                  <SelectTrigger className="lg:col-span-2">
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All conditions</SelectItem>
                    {conditionOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={ageGroup} onValueChange={setAgeGroup}>
                  <SelectTrigger className="lg:col-span-2">
                    <SelectValue placeholder="Age group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All ages</SelectItem>
                    {ageOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <SelectTrigger className="lg:col-span-2">
                    <SelectValue placeholder="Specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All specialties</SelectItem>
                    {specialtyOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={careLevel} onValueChange={setCareLevel}>
                  <SelectTrigger className="lg:col-span-2">
                    <SelectValue placeholder="Care level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All care levels</SelectItem>
                    {careLevelOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 text-blue-700" />
                Citation transparency active: {filteredGuidelines.length} protocols with linked source studies.
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                {/* Guidelines list would go here */}
                <div className="col-span-2 text-center py-8 text-slate-500">
                  Loading guidelines...
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Footer placeholder */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p>© 2024 Healthcare Portal. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
