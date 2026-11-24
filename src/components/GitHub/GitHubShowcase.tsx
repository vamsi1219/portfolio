import React, { useEffect, useState } from 'react';
import { ExternalLink, Code2, Star, Info } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { githubShowcaseData } from '../../data/github';
import { profileData } from '../../data/profile';
import {
  fetchGitHubProfileAndRepos,
  LiveGitHubProfile,
  LiveGitHubRepo,
} from '../../services/github';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export const GitHubShowcase: React.FC = () => {
  const [liveProfile, setLiveProfile] = useState<LiveGitHubProfile | null>(null);
  const [liveRepos, setLiveRepos] = useState<LiveGitHubRepo[] | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const configuredUsername = profileData.contact.githubUsername.trim();

  useEffect(() => {
    if (!configuredUsername) return;
    let active = true;

    fetchGitHubProfileAndRepos(configuredUsername)
      .then(({ profile, repos }) => {
        if (!active) return;
        setLiveProfile(profile);
        setLiveRepos(repos);
      })
      .catch(() => {
        if (!active) return;
        setApiError('Using local repository configuration.');
      });

    return () => {
      active = false;
    };
  }, [configuredUsername]);

  const profileUrl =
    liveProfile?.html_url ||
    profileData.contact.githubUrl ||
    githubShowcaseData.profileUrl;

  return (
    <section id="github" className="py-20 sm:py-28 border-t border-[#273244]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source & Code"
          title="Explore My GitHub"
          subtitle="Repositories, code samples, and development activity. Connect your GitHub username in src/data/profile.ts to load live public repositories."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Profile Card */}
          <Reveal className="lg:col-span-4">
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 space-y-5">
              <div className="flex items-center gap-4">
                {liveProfile?.avatar_url ? (
                  <img
                    src={liveProfile.avatar_url}
                    alt={`${profileData.name} GitHub avatar`}
                    className="h-14 w-14 rounded-2xl border border-[#273244] object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#273244] bg-[#0B0F19] text-[#A3E635]">
                    <FaGithub className="h-7 w-7" />
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-bold text-[#F9FAFB]">
                    {liveProfile?.name || profileData.name}
                  </h3>
                  <p className="font-mono text-xs text-[#9CA3AF]">
                    @{liveProfile?.login || configuredUsername || githubShowcaseData.username}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {liveProfile?.bio || githubShowcaseData.bio}
              </p>

              {liveProfile ? (
                <div className="rounded-xl border border-[#273244] bg-[#0B0F19] px-4 py-3 text-xs text-[#D1D5DB] flex items-center justify-between">
                  <span>Public Repositories</span>
                  <span className="font-mono font-semibold text-[#A3E635]">
                    {liveProfile.public_repos}
                  </span>
                </div>
              ) : (
                <div className="rounded-xl border border-[#273244] bg-[#0B0F19] p-3.5 text-xs text-[#9CA3AF] flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>
                    {apiError ||
                      'Placeholder mode: Add your GitHub username in src/data/profile.ts to sync public repositories.'}
                  </span>
                </div>
              )}

              {profileUrl ? (
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-colors"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>View GitHub Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-[#273244] px-4 py-2.5 text-center text-xs font-mono text-[#9CA3AF]">
                  GitHub profile link configurable
                </div>
              )}
            </div>
          </Reveal>

          {/* Repositories & Contribution Placeholder */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveRepos && liveRepos.length > 0
                ? liveRepos.slice(0, 3).map((repo, idx) => (
                    <Reveal key={repo.id} delay={idx * 0.06}>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col justify-between rounded-2xl border border-[#273244] bg-[#111827]/80 p-5 hover:border-[#A3E635]/50 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <Code2 className="h-4 w-4 text-[#A3E635]" />
                            <ExternalLink className="h-3.5 w-3.5 text-[#9CA3AF] group-hover:text-[#A3E635]" />
                          </div>
                          <h4 className="font-semibold text-[#F9FAFB] group-hover:text-[#A3E635] truncate">
                            {repo.name}
                          </h4>
                          <p className="mt-2 text-xs text-[#9CA3AF] line-clamp-3 leading-relaxed">
                            {repo.description || 'No repository description provided.'}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#273244] flex items-center justify-between text-xs text-[#9CA3AF]">
                          <span className="font-mono">
                            {repo.language || 'Code'}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-[#A3E635]" />
                            {repo.stargazers_count}
                          </span>
                        </div>
                      </a>
                    </Reveal>
                  ))
                : githubShowcaseData.repositories.map((repo, idx) => (
                    <Reveal key={repo.id} delay={idx * 0.06}>
                      <div className="flex h-full flex-col justify-between rounded-2xl border border-[#273244] bg-[#111827]/70 p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <Code2 className="h-4 w-4 text-[#8B5CF6]" />
                            <span className="rounded bg-[#0B0F19] px-2 py-0.5 font-mono text-[10px] text-[#9CA3AF] border border-[#273244]">
                              Placeholder
                            </span>
                          </div>
                          <h4 className="font-semibold text-[#F9FAFB] text-sm">
                            {repo.name}
                          </h4>
                          <p className="mt-2 text-xs text-[#9CA3AF] leading-relaxed">
                            {repo.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#273244] flex items-center justify-between text-[11px] font-mono text-[#6B7280]">
                          <span>{repo.language || 'Language: TBD'}</span>
                          <span>Editable</span>
                        </div>
                      </div>
                    </Reveal>
                  ))}
            </div>

            {/* Contribution Graph Placeholder */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-[#273244] bg-[#111827]/70 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h4 className="text-sm font-semibold text-[#F9FAFB]">
                    Contribution Activity
                  </h4>
                  <span className="text-xs font-mono text-[#9CA3AF]">
                    Visual placeholder — connect GitHub profile for live history
                  </span>
                </div>

                {/* Decorative 26-column x 7-row placeholder grid */}
                <div
                  aria-hidden="true"
                  className="grid grid-cols-13 sm:grid-cols-26 gap-1.5"
                >
                  {Array.from({ length: 26 * 5 }).map((_, i) => {
                    const level = (i * 7 + (i % 5)) % 4;
                    const bg =
                      level === 0
                        ? 'bg-[#0B0F19]'
                        : level === 1
                          ? 'bg-[#A3E635]/15'
                          : level === 2
                            ? 'bg-[#A3E635]/35'
                            : 'bg-[#A3E635]/60';
                    return (
                      <div
                        key={i}
                        className={`h-3 rounded-[3px] border border-[#273244]/50 ${bg}`}
                      />
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
