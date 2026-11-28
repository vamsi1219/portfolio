import { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: 'Vamsi Koduri',
  monogram: 'VK',
  title: 'Full Stack Developer',
  experienceYears: '1.8 Years',
  availability: {
    status: 'Open to Software Engineering Opportunities',
    isAvailable: true,
  },
  hero: {
    greeting: "HELLO, I'M VAMSI KODURI",
    headline: 'Building Digital Experiences That Make an Impact.',
    subheadline:
      "I'm a Full Stack Developer with 1.8 years of experience transforming ideas into modern web and mobile applications.",
    highlightTechnologies: ['React.js', 'React Native', 'Java', 'Spring Boot'],
  },
  summary: [
    "I'm a Full Stack Developer with 1.8 years of experience building modern web and mobile applications.",
    'I enjoy solving real-world problems through technology and developing scalable applications using React, React Native, Java and Spring Boot.',
    'I have hands-on experience in frontend development, API integration, database management and application development.',
    "I'm passionate about building meaningful products, writing clean code and continuously improving my technical skills.",
  ],
  about: {
    paragraphs: [
      "I'm a software developer who enjoys creating applications that solve real-world problems.",
      'With 1.8 years of experience, I have worked with modern frontend technologies, mobile development and backend application development.',
      'I enjoy exploring new technologies, solving technical challenges and improving application performance and user experience.',
    ],
    focusAreas: [
      'Software Development',
      'Frontend Development',
      'Mobile App Development',
      'REST API Integration',
      'Database Management',
      'Problem Solving',
    ],
    highlightCards: [
      {
        label: 'Experience',
        value: '1.8 Years',
        description: 'Building modern web and mobile applications',
      },
      {
        label: 'Portfolio Showcase',
        value: '3 Featured Projects',
        description: 'Education tech, CRM software & personal work',
      },
      {
        label: 'Tech Stack',
        value: 'Multiple Technologies',
        description: 'React, React Native, Java, Spring Boot & SQL',
      },
      {
        label: 'Growth Mindset',
        value: 'Continuous Learning',
        description: 'Focused on clean code & scalable architecture',
      },
    ],
  },
  careerInterests: [
    'Full Stack Development',
    'Frontend Engineering',
    'Mobile Application Development',
    'Software Engineering',
    'Scalable Application Development',
  ],
  contact: {
    // Replace with your real contact email and set isEmailConfigured to true
    email: 'kodurisaivamsi@gmail.com',
    isEmailConfigured: true,
    // Replace with your actual GitHub profile URL and username
    githubUrl: '',
    githubUsername: '',
    // Replace with your actual LinkedIn profile URL
    linkedinUrl: '',
    location: 'Available for Remote & On-site Roles',
  },
  resume: {
    // Place your PDF in public/resume/Vamsi_Koduri_Resume.pdf and set isConfigured to true
    filePath: '/resume/Vamsi_Koduri_Resume.pdf',
    fileName: 'Vamsi_Koduri_Resume.pdf',
    isConfigured: false,
    instructions:
      'Add your resume PDF to public/resume/Vamsi_Koduri_Resume.pdf and set resume.isConfigured = true in src/data/profile.ts.',
  },
  seo: {
    siteUrl: 'https://portfolio-delta-wheat-ilpwlod0k6.vercel.app',
    title: 'Vamsi Koduri | Full Stack Developer',
    description:
      'Portfolio of Vamsi Koduri — Full Stack Developer with 1.8 years of experience building modern web and mobile applications with React, React Native, Java, and Spring Boot.',
  },
};
