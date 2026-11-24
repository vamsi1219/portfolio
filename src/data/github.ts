import { GitHubShowcaseData } from '../types';

export const githubShowcaseData: GitHubShowcaseData = {
  // Set your GitHub username and profileUrl, then set isConfigured: true to enable live GitHub API fetching
  username: 'your-github-username',
  profileUrl: '',
  isConfigured: false,
  bio: 'Full Stack Developer building web and mobile applications with React, React Native, Java, and Spring Boot.',
  repositories: [
    {
      id: 'repo-placeholder-1',
      name: '[Repository Name — Editable]',
      description:
        'Configure your GitHub username in src/data/profile.ts & src/data/github.ts, or list your public repositories here.',
      language: null,
      url: null,
      isPlaceholder: true,
    },
    {
      id: 'repo-placeholder-2',
      name: '[Repository Name — Editable]',
      description:
        'Public repositories will load automatically from the GitHub REST API once your GitHub username is configured.',
      language: null,
      url: null,
      isPlaceholder: true,
    },
    {
      id: 'repo-placeholder-3',
      name: '[Repository Name — Editable]',
      description:
        'Showcase your open-source work, full-stack templates, or mobile app experiments here.',
      language: null,
      url: null,
      isPlaceholder: true,
    },
  ],
};
