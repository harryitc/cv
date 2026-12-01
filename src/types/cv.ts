export type Locale = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  handle: string;
  platform: 'github' | 'linkedin' | 'globe' | 'mail' | 'terminal';
}

export interface MetricItem {
  id: string;
  value: string;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface SkillGroup {
  id: string;
  code: string;
  category: LocalizedText;
  summary: LocalizedText;
  items: {
    name: string;
    level: 'Core' | 'Advanced' | 'Production';
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  company: LocalizedText;
  location: LocalizedText;
  employmentType: LocalizedText;
  current?: boolean;
  summary: LocalizedText;
  achievements: LocalizedText[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  tagline: LocalizedText;
  category: 'ai' | 'platform' | 'cloud';
  status: 'PRODUCTION' | 'ACTIVE' | 'OPEN-SOURCE';
  role: LocalizedText;
  period: string;
  description: LocalizedText;
  impactMetrics: LocalizedText[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: LocalizedText;
  institution: LocalizedText;
  details: LocalizedText;
}

export interface CertificationItem {
  id: string;
  year: string;
  name: LocalizedText;
  issuer: string;
  credentialUrl?: string;
}

export interface CVProfile {
  systemMeta: {
    nodeId: string;
    domain: string;
    version: string;
    lastUpdated: string;
  };
  identity: {
    handle: string;
    fullName: LocalizedText;
    headline: LocalizedText;
    subHeadline: LocalizedText;
    availabilityBadge: LocalizedText;
    availableForWork: boolean;
    location: LocalizedText;
    email: string;
    phone?: string;
    avatarInitials: string;
    avatarUrl?: string;
    summary: LocalizedText;
    focusAreas: LocalizedText[];
  };
  metrics: MetricItem[];
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
