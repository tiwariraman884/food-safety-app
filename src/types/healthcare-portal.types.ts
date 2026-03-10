// Enhanced Healthcare Portal Types
import { ReactNode } from 'react';

// ============================================
// CLINICAL KNOWLEDGE HUB TYPES
// ============================================

export type EvidenceLevel = 'Grade A' | 'Grade B' | 'Grade C';
export type EvidenceTag = 'Systematic Review' | 'RCT-backed' | 'Meta-analysis' | 'Expert Consensus';
export type Condition = 'Diabetes' | 'CKD' | 'Obesity' | 'PCOS' | 'Hypertension' | 'Cardiovascular' | 'Oncology' | 'Pediatric';
export type AgeGroup = 'Pediatric' | 'Adult' | 'Geriatric';
export type Specialty = 'Endocrinology' | 'Cardiology' | 'Nephrology' | 'Oncology' | 'General Practice' | 'Pediatric';
export type CareLevel = 'Primary Care' | 'Hospital' | 'ICU';

export interface ReferencedStudy {
  title: string;
  journal: string;
  url: string;
  doi?: string;
  authors?: string[];
  yearPublished?: number;
}

export interface Guideline {
  id: string;
  title: string;
  condition: Condition;
  ageGroup: AgeGroup;
  specialty: Specialty;
  careLevel: CareLevel;
  summary: string;
  protocolPdf: string;
  evidenceLevel: EvidenceLevel;
  evidenceTags: EvidenceTag[];
  version: string;
  versionHistory?: string[];
  readTime: string;
  updatedAt: string;
  createdAt?: string;
  studies: ReferencedStudy[];
  keywords?: string[];
  relatedGuidelines?: string[];
}

// ============================================
// PATIENT COMMUNICATION TOOLKIT TYPES
// ============================================

export type LiteracyLevel = 'Basic' | 'Intermediate' | 'Advanced';
export type DietType = 'Vegan' | 'Renal' | 'Low Sodium' | 'Diabetic' | 'High Protein' | 'Cardiac' | 'Gluten-free' | 'Mediterranean';
export type Language = 'English' | 'Spanish' | 'French' | 'Hindi' | 'Mandarin' | 'Arabic' | 'Portuguese' | 'Japanese';

export interface ToolkitResource {
  id: string;
  title: string;
  diseaseType: Condition;
  literacyLevel: LiteracyLevel;
  language: Language;
  dietType: DietType;
  pdfUrl: string;
  docxUrl: string;
  qrUrl: string;
  infographicUrl: string;
  mealTemplateUrl: string;
  portionChartUrl: string;
  foodExchangeUrl: string;
  description?: string;
  targetAudience?: string;
  estimatedTime?: string;
}

export interface PersonalizedMealPlan {
  id: string;
  planIdentifier: string;
  patientName?: string;
  calorieTarget: number;
  mealPattern: string;
  clinicName: string;
  clinicLogoUrl?: string;
  doctorName: string;
  doctorSignatureUrl?: string;
  generatedDate: string;
  seven_day_meals?: MealDay[];
  notes?: string;
}

export interface MealDay {
  day: string;
  meals: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks?: string[];
  };
}

// ============================================
// PROFESSIONAL DEVELOPMENT CENTER TYPES
// ============================================

export interface CourseModule {
  id: string;
  title: string;
  type: 'pre-test' | 'webinar' | 'case-study' | 'post-test' | 'slides' | 'assignment';
  description?: string;
  completed: boolean;
  completionDate?: string;
  score?: number;
}

export interface LearningTrack {
  id: string;
  title: string;
  description?: string;
  credits: number;
  completion: number;
  renewalDeadline: string;
  accreditation: string;
  certificateId: string;
  qrVerifiableUrl?: string;
  linkedInBadgeUrl?: string;
  modules: CourseModule[];
  instructor?: string;
  startDate?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface DigitalCredential {
  id: string;
  title: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
  qrCode: string;
  linkedInBadgeUrl: string;
  pdfCertificateUrl: string;
  verificationUrl: string;
}

export interface LearningDashboard {
  creditsEarned: number;
  totalCredits: number;
  coursesCompleted: number;
  pendingCertifications: number;
  nextRenewalDeadline: string;
  completionRate: number;
  badges: DigitalCredential[];
}

// ============================================
// CLINICAL COLLABORATION NETWORK TYPES
// ============================================

export interface ProfessionalProfile {
  id: string;
  name: string;
  title?: string;
  specialty: Specialty;
  yearsOfExperience: number;
  researchAreas: string[];
  credentials?: string[];
  verified: boolean;
  avatarUrl?: string;
  bio?: string;
  institutions?: string[];
}

export type InteractionType = 'Case Discussion' | 'Clinical Dilemma' | 'Poll' | 'Research Collaboration' | 'Q&A';

export interface ClinicalInteraction {
  id: string;
  type: InteractionType;
  title: string;
  description?: string;
  author: ProfessionalProfile;
  createdAt: string;
  updatedAt: string;
  responses: number;
  views: number;
  deIdentified: boolean;
  tags?: string[];
}

export interface ExpertEvent {
  id: string;
  title: string;
  description: string;
  type: 'Monthly Expert AMA' | 'Journal Club' | 'Conference' | 'Research Funding';
  speaker?: string;
  date: string;
  time?: string;
  registrationUrl?: string;
  recordingUrl?: string;
  attendees?: number;
}

export interface ClinicalNetwork {
  totalMembers: number;
  activeDiscussions: number;
  monthlyAMAs: number;
  journalClubs: number;
  researchFundingAlerts: number;
  hipaaCompliant: boolean;
}

// ============================================
// CLINICAL TOOLS TYPES
// ============================================

export interface ClinicalTool {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  category?: 'Calculator' | 'Screening' | 'Assessment' | 'Checker';
  evidence?: EvidenceLevel;
}

// ============================================
// ACTIVITY & PERSONALIZATION TYPES
// ============================================

export interface UserPreference {
  preferredConditions?: Condition[];
  preferredAgeGroups?: AgeGroup[];
  preferredSpecialties?: Specialty[];
  preferredLanguage?: Language;
  preferredLiteracyLevel?: LiteracyLevel;
  theme?: 'light' | 'dark';
  emailNotifications?: boolean;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  category: 'guideline' | 'toolkit' | 'education' | 'collaboration';
  description?: string;
}

export interface PortalMetrics {
  guidelinesIndexed: number;
  clinicalTools: number;
  bookmarkedProtocols: number;
  creditsEarned: number;
  lastGuidelineUpdate: string;
  totalNetworkMembers: number;
  activeDiscussions: number;
}
