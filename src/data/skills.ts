import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    subtitle: 'Building responsive, interactive web and mobile user interfaces',
    items: [
      { id: 'html5', name: 'HTML5', iconKey: 'html5', category: 'frontend' },
      { id: 'css3', name: 'CSS3', iconKey: 'css3', category: 'frontend' },
      { id: 'javascript', name: 'JavaScript', iconKey: 'javascript', category: 'frontend' },
      { id: 'typescript', name: 'TypeScript', iconKey: 'typescript', category: 'frontend' },
      { id: 'react', name: 'React.js', iconKey: 'react', category: 'frontend' },
      { id: 'react-native', name: 'React Native', iconKey: 'react-native', category: 'frontend' },
      { id: 'tailwind', name: 'Tailwind CSS', iconKey: 'tailwind', category: 'frontend' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Developing RESTful services, business logic, and data access layers',
    items: [
      { id: 'java', name: 'Java', iconKey: 'java', category: 'backend' },
      { id: 'spring-boot', name: 'Spring Boot', iconKey: 'spring-boot', category: 'backend' },
      { id: 'rest-apis', name: 'REST APIs', iconKey: 'rest-apis', category: 'backend' },
      { id: 'jdbc', name: 'JDBC', iconKey: 'jdbc', category: 'backend' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Designing relational schemas and managing persistent application data',
    items: [
      { id: 'mysql', name: 'MySQL', iconKey: 'mysql', category: 'database' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    subtitle: 'Version control, API testing, containerization, and daily development',
    items: [
      { id: 'git', name: 'Git', iconKey: 'git', category: 'tools' },
      { id: 'github', name: 'GitHub', iconKey: 'github', category: 'tools' },
      { id: 'vscode', name: 'VS Code', iconKey: 'vscode', category: 'tools' },
      { id: 'docker', name: 'Docker', iconKey: 'docker', category: 'tools' },
      { id: 'postman', name: 'Postman', iconKey: 'postman', category: 'tools' },
    ],
  },
];
