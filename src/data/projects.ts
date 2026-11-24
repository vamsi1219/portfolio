import { ProjectItem } from '../types';

export const projectsData: ProjectItem[] = [
  {
    id: 'teacherconnect',
    slug: 'teacherconnect',
    number: '01',
    title: 'TeacherConnect',
    category: 'Education Technology / Learning Platform',
    filterGroup: 'Education Tech',
    status: 'Completed',
    shortDescription:
      'TeacherConnect is an education platform designed to connect students with teachers and simplify the process of discovering suitable educators.',
    overview:
      'TeacherConnect is an education technology platform built to bridge the gap between students and educators. It streamlines teacher discovery, structured profile browsing, onboarding, and location-aware search into an accessible mobile-first learning platform experience.',
    problemStatement:
      'Students often struggle to find qualified educators tailored to their learning needs and preferred location, while teachers lack a dedicated, structured way to present their profiles and reach prospective learners.',
    proposedSolution:
      'A unified mobile-first platform featuring dedicated student and teacher profiles, structured teacher registration, multi-criteria search and filtering, and location-based discovery backed by REST APIs and a relational database.',
    keyFeatures: [
      'Teacher discovery with structured browse & search workflows',
      'Detailed teacher profiles and dedicated student profiles',
      'Teacher registration and onboarding flow',
      'Search and filtering across subjects and criteria',
      'Location-based discovery to connect nearby students and educators',
      'Mobile application experience backed by REST API integration',
    ],
    myContribution: [
      'Developed mobile application screens and reusable UI components with React Native',
      'Integrated frontend workflows with backend REST APIs built with Java and Spring Boot',
      'Worked with MySQL data models for user profiles, registration, and discovery queries',
      'Implemented search, filtering, and profile state management across student and teacher flows',
    ],
    technologies: ['React Native', 'Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    screenshots: [
      {
        id: 'tc-discovery',
        title: 'Teacher Discovery & Location Filter',
        caption: 'Location-based educator discovery with subject filtering and search.',
        imageUrl: null,
        mockupVariant: 'teacherconnect-discovery',
      },
      {
        id: 'tc-profile',
        title: 'Educator & Student Profiles',
        caption: 'Structured profile views showcasing educator details and student preferences.',
        imageUrl: null,
        mockupVariant: 'teacherconnect-profile',
      },
      {
        id: 'tc-registration',
        title: 'Teacher Registration Flow',
        caption: 'Guided registration workflow for educators joining the platform.',
        imageUrl: null,
        mockupVariant: 'teacherconnect-registration',
      },
    ],
    // Add your actual GitHub repository and live demo URLs when ready
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'crm-system',
    slug: 'crm-system',
    number: '02',
    title: 'CRM System',
    category: 'Business Software / Customer Relationship Management',
    filterGroup: 'Business Software',
    status: 'Completed',
    shortDescription:
      'CRM is a business management application designed to organize customer information and simplify customer relationship workflows.',
    overview:
      'A business management web application built to centralize customer records, organize lead pipelines, track follow-ups, and surface actionable business analytics through a responsive dashboard interface.',
    problemStatement:
      'Growing teams often rely on fragmented spreadsheets to track leads and customer interactions, leading to missed follow-ups, inconsistent customer records, and poor visibility into pipeline status.',
    proposedSolution:
      'A structured CRM dashboard providing centralized customer and lead management, follow-up tracking, fast search and filtering, and visual analytics powered by REST API integration.',
    keyFeatures: [
      'Customer management with structured customer profiles',
      'Lead management and pipeline organization',
      'Follow-up tracking to keep customer interactions on schedule',
      'Fast search and filtering across customer and lead records',
      'Interactive dashboard with business analytics',
      'REST API integration for synchronized data workflows',
    ],
    myContribution: [
      'Built responsive CRM dashboard views, customer tables, and profile panels',
      'Implemented search, filtering, lead tracking, and follow-up UI workflows',
      'Integrated frontend views with REST APIs for customer and lead data',
      'Focused on clean component architecture and intuitive data presentation',
    ],
    // Update with the exact technologies used in your CRM implementation
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    screenshots: [
      {
        id: 'crm-dashboard',
        title: 'CRM Executive Dashboard',
        caption: 'Centralized overview with customer metrics, pipeline summary, and activity table.',
        imageUrl: null,
        mockupVariant: 'crm-dashboard',
      },
      {
        id: 'crm-leads',
        title: 'Customer & Lead Directory',
        caption: 'Searchable, filterable customer and lead management table with follow-up status.',
        imageUrl: null,
        mockupVariant: 'crm-leads',
      },
      {
        id: 'crm-analytics',
        title: 'Business Analytics View',
        caption: 'Visual breakdown of lead stages and follow-up tracking.',
        imageUrl: null,
        mockupVariant: 'crm-analytics',
      },
    ],
    // Add your actual GitHub repository and live demo URLs when ready
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'homider',
    slug: 'homider',
    number: '03',
    title: 'Homider',
    category: 'Personal Project',
    filterGroup: 'Personal Project',
    status: 'Configurable Placeholder',
    shortDescription:
      'Personal software project — editable showcase entry ready for your project overview, architecture, screenshots, and links.',
    overview:
      '[Editable Project Overview] Add a concise description of what Homider is, who it is built for, and the core value it delivers in src/data/projects.ts.',
    problemStatement:
      '[Editable Problem Statement] Describe the specific problem or gap that inspired you to build Homider.',
    proposedSolution:
      '[Editable Solution] Outline the technical approach and user experience you designed to solve the problem.',
    keyFeatures: [
      '[Editable Feature 1] Add a key capability implemented in Homider',
      '[Editable Feature 2] Add another core workflow or user feature',
      '[Editable Feature 3] Add technical or architectural highlight',
    ],
    myContribution: [
      '[Editable Contribution] Describe your end-to-end ownership, UI/UX decisions, or backend integration',
    ],
    // Add the actual technologies used in Homider
    technologies: ['Configurable in projects.ts'],
    screenshots: [
      {
        id: 'homider-preview',
        title: 'Project Screenshot Placeholder',
        caption:
          'Add your Homider screenshots to src/assets/images/ and reference them in src/data/projects.ts.',
        imageUrl: null,
        mockupVariant: 'homider-placeholder',
      },
    ],
    // Add your actual GitHub repository and live demo URLs when ready
    githubUrl: null,
    liveDemoUrl: null,
    isEditablePlaceholder: true,
  },
];
