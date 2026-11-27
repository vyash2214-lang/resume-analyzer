export type ViewKey = 'dashboard' | 'analyze' | 'results' | 'matcher' | 'builder' | 'history' | 'insights' | 'settings';

export type AnalysisMode = 'rule-based demo' | 'server AI';
export type RecommendationTone = 'strong' | 'improve' | 'important';

export interface JobProfile {
  title: string;
  company: string;
  description: string;
  requiredSkills: string;
  experienceRequirements: string;
}

export interface ResumeDraft {
  name: string;
  text: string;
  fileType?: string;
  uploadedAt: string;
}

export interface KeywordMatch {
  term: string;
  type: 'exact' | 'related';
  context: string;
}

export interface Recommendation {
  id: string;
  tone: RecommendationTone;
  issue: string;
  why: string;
  improvement: string;
  example?: string;
}

export interface SectionReview {
  section: string;
  status: 'strong' | 'improve' | 'missing';
  note: string;
  rewrite?: string;
}

export interface AnalysisReport {
  id: string;
  createdAt: string;
  resumeName: string;
  resumeText: string;
  job: JobProfile;
  mode: AnalysisMode;
  overallScore: number;
  atsScore: number;
  matchScore: number | null;
  qualityLabel: string;
  overallAssessment: string;
  matchedKeywords: KeywordMatch[];
  missingKeywords: string[];
  technicalSkills: string[];
  softSkills: string[];
  relevantSkills: string[];
  experienceNotes: string[];
  projectNotes: string[];
  educationNotes: string[];
  recommendations: Recommendation[];
  sectionReviews: SectionReview[];
  breakdown: {
    structure: number;
    evidence: number;
    tailoring: number;
  };
}

export interface MatcherJob extends JobProfile {
  id: string;
}

export interface BuilderEntry {
  id: string;
  title: string;
  subtitle: string;
  details: string;
}

export interface BuilderData {
  template: 'minimal' | 'technical' | 'graduate';
  personal: {
    name: string;
    role: string;
    email: string;
    location: string;
    links: string;
  };
  summary: string;
  skills: string;
  education: BuilderEntry[];
  experience: BuilderEntry[];
  projects: BuilderEntry[];
  certifications: BuilderEntry[];
  achievements: string;
}

export interface AppPrefs {
  displayName: string;
  theme: 'dark' | 'dim';
  privacyAccepted: boolean;
}
