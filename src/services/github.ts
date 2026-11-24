export interface LiveGitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
}

export interface LiveGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
}

export async function fetchGitHubProfileAndRepos(username: string): Promise<{
  profile: LiveGitHubProfile;
  repos: LiveGitHubRepo[];
}> {
  const cleanUsername = encodeURIComponent(username.trim());
  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${cleanUsername}`),
    fetch(
      `https://api.github.com/users/${cleanUsername}/repos?sort=updated&per_page=6`
    ),
  ]);

  if (!profileRes.ok || !reposRes.ok) {
    throw new Error('Unable to load GitHub data for the configured username.');
  }

  const profile: LiveGitHubProfile = await profileRes.json();
  const repos: LiveGitHubRepo[] = await reposRes.json();

  return {
    profile,
    repos: repos.filter((repo) => !repo.fork).slice(0, 6),
  };
}
