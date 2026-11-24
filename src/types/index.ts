export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  experienceYears: string;
  availability: {
    status: string;
    isAvailable: boolean;
  };
  hero: {
    greeting: string;
    headline: string;
    subheadline: string;
    highlightTechnologies: string[];
  };
  summary: string[];
  about: {
    paragraphs: string[];
    focusAreas: string[];
    highlightCards: {
      label: string;
      value: string;
      description: string;
    }[];
  };
  careerInterests: string[];
  contact: {
    email: string;
    isEmailConfigured: boolean;
    githubUrl: string;
    githubUsername: string;
    linkedinUrl: string;
    location: string;
  };
  resume: {
    filePath: string;
    fileName: string;
    isConfigured: boolean;
    instructions: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
  };
}

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  category: SkillCategoryId;
  accentColor?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type ProjectStatus = 'Completed' | 'In Development' | 'Configurable Placeholder';

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  imageUrl: string | null;
  mockupVariant: 'teacherconnect-discovery' | 'teacherconnect-profile' | 'teacherconnect-registration' | 'crm-dashboard' | 'crm-leads' | 'crm-analytics' | 'homider-placeholder';
}

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  filterGroup: 'Education Tech' | 'Business Software' | 'Personal Project';
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  myContribution: string[];
  technologies: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isEditablePlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  companyName: string;
  jobTitle: string;
  duration: string;
  location: string;
  isPlaceholder: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface GitHubRepoPlaceholder {
  id: string;
  name: string;
  description: string;
  language: string | null;
  url: string | null;
  isPlaceholder: boolean;
}

export interface GitHubShowcaseData {
  username: string;
  profileUrl: string;
  isConfigured: boolean;
  bio: string;
  repositories: GitHubRepoPlaceholder[];
}
