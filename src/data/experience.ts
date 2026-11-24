import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-1',
    companyName: '[Company Name — Editable Placeholder]',
    jobTitle: 'Full Stack Developer',
    duration: '1.8 Years (Editable Dates)',
    location: '[Location / Remote — Editable]',
    isPlaceholder: true,
    summary:
      'Developing modern web and mobile applications with a focus on frontend engineering, REST API integration, and full-stack application delivery.',
    responsibilities: [
      'Frontend application development using React.js, TypeScript, and Tailwind CSS',
      'Cross-platform mobile application development with React Native',
      'REST API integration and state management for data-driven user interfaces',
      'Backend development exposure using Java and Spring Boot',
      'Database integration and query management with MySQL',
      'Debugging, issue resolution, and ongoing application maintenance',
    ],
    technologies: [
      'React.js',
      'React Native',
      'TypeScript',
      'Java',
      'Spring Boot',
      'MySQL',
      'REST APIs',
    ],
    achievements: [
      '[Editable Achievement] Update src/data/experience.ts with specific project milestones or impact delivered at your employer.',
    ],
  },
];
