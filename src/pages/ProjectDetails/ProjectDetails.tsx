import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  Wrench,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../../data/projects';
import { profileData } from '../../data/profile';
import { ProjectMockup } from '../../components/common/ProjectMockup';

export const ProjectDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveScreenshotIdx(0);
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
        <Helmet>
          <title>Project Not Found | {profileData.name}</title>
        </Helmet>
        <div className="max-w-md text-center space-y-4 rounded-2xl border border-[#273244] bg-[#111827] p-8">
          <h1 className="text-2xl font-bold text-[#F9FAFB]">Project Not Found</h1>
          <p className="text-sm text-[#9CA3AF]">
            The requested project could not be found.
          </p>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-5 py-2.5 text-sm font-semibold text-[#0B0F19]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </main>
    );
  }

  const activeScreenshot = project.screenshots[activeScreenshotIdx] ?? project.screenshots[0];
  const canonicalUrl = `${profileData.seo.siteUrl}/projects/${project.slug}`;

  return (
    <>
      <Helmet>
        <title>
          {project.title} | {profileData.name}
        </title>
        <meta name="description" content={project.shortDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={`${project.title} | ${profileData.name}`} />
        <meta property="og:description" content={project.shortDescription} />
        <meta property="og:url" content={canonicalUrl} />
      </Helmet>

      <motion.main
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="min-h-screen pt-24 pb-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[#273244] bg-[#111827] px-4 py-2 text-sm font-medium text-[#D1D5DB] hover:border-[#A3E635]/50 hover:text-[#A3E635] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>
          </div>

          {/* Header */}
          <header className="mb-10 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-[#273244] bg-[#111827] px-3 py-1 font-mono text-xs font-semibold text-[#A3E635]">
                Project {project.number}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-[#8B5CF6]">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-medium ${
                  project.status === 'Completed'
                    ? 'border-[#A3E635]/30 bg-[#A3E635]/10 text-[#A3E635]'
                    : 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#C4B5FD]'
                }`}
              >
                {project.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F9FAFB]">
              {project.title}
            </h1>

            <p className="max-w-3xl text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              {project.overview}
            </p>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#273244] bg-[#111827] px-4 py-2.5 text-sm font-semibold text-[#F9FAFB] hover:border-[#A3E635]/50 hover:text-[#A3E635] transition-colors"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[#273244] bg-[#111827]/60 px-4 py-2.5 text-xs font-mono text-[#9CA3AF]">
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub Repository Link: Configurable in projects.ts</span>
                </span>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[#273244] bg-[#111827]/60 px-4 py-2.5 text-xs font-mono text-[#9CA3AF]">
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo Link: Configurable in projects.ts</span>
                </span>
              )}
            </div>
          </header>

          {/* Interactive Screenshot Gallery */}
          <section aria-label="Application Screenshots" className="mb-12">
            <div className="overflow-hidden rounded-2xl border border-[#273244] bg-[#111827]">
              <div className="h-72 sm:h-96 md:h-[430px] w-full border-b border-[#273244]">
                <ProjectMockup
                  screenshot={activeScreenshot}
                  alt={`${project.title} - ${activeScreenshot.title}`}
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#F9FAFB]">
                    {activeScreenshot.title}
                  </h2>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    {activeScreenshot.caption}
                  </p>
                </div>

                {project.screenshots.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setActiveScreenshotIdx(idx)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          idx === activeScreenshotIdx
                            ? 'bg-[#A3E635] text-[#0B0F19] font-semibold'
                            : 'border border-[#273244] bg-[#0B0F19] text-[#9CA3AF] hover:text-[#F9FAFB]'
                        }`}
                      >
                        Screen {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#F9FAFB] mb-3">
                <Target className="h-5 w-5 text-[#8B5CF6]" />
                <h2 className="text-xl font-bold">Problem Statement</h2>
              </div>
              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#F9FAFB] mb-3">
                <Lightbulb className="h-5 w-5 text-[#A3E635]" />
                <h2 className="text-xl font-bold">Proposed Solution</h2>
              </div>
              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          {/* Features, Contribution, Technologies */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-[#F9FAFB] mb-4">
                  <Layers className="h-5 w-5 text-[#A3E635]" />
                  <h2 className="text-xl font-bold">Key Features</h2>
                </div>
                <ul className="space-y-2.5">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#D1D5DB]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#A3E635] shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-[#F9FAFB] mb-4">
                  <Wrench className="h-5 w-5 text-[#8B5CF6]" />
                  <h2 className="text-xl font-bold">My Contribution</h2>
                </div>
                <ul className="space-y-2.5">
                  {project.myContribution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#D1D5DB]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-7">
                <h2 className="text-xl font-bold text-[#F9FAFB] mb-4">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#273244] bg-[#0B0F19] px-3.5 py-2 font-mono text-xs sm:text-sm text-[#A3E635]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#273244] pt-6">
                  <Link
                    to="/#projects"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#273244] bg-[#0B0F19] px-4 py-3 text-sm font-semibold text-[#F9FAFB] hover:border-[#A3E635]/60 hover:text-[#A3E635] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Explore All Projects</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </motion.main>
    </>
  );
};
