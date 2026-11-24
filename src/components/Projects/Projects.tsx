import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../../data/projects';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { ProjectMockup } from '../common/ProjectMockup';

type FilterOption = 'All' | 'Education Tech' | 'Business Software' | 'Personal Project';

const filterOptions: FilterOption[] = [
  'All',
  'Education Tech',
  'Business Software',
  'Personal Project',
];

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.filterGroup === selectedFilter);

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-[#273244]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects I've Worked On"
            subtitle="A focused showcase of web and mobile applications across education technology, business software, and personal exploration."
          />

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 mb-4 md:mb-16"
          >
            {filterOptions.map((option) => {
              const active = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedFilter(option)}
                  aria-pressed={active}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#A3E635] text-[#0B0F19] font-semibold'
                      : 'border border-[#273244] bg-[#111827] text-[#9CA3AF] hover:border-[#A3E635]/40 hover:text-[#F9FAFB]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.25 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#273244] bg-[#111827]/80 hover:border-[#A3E635]/50 transition-colors shadow-xl shadow-black/20"
              >
                {/* Project Visual Preview */}
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block h-56 overflow-hidden border-b border-[#273244]"
                >
                  <ProjectMockup
                    screenshot={project.screenshots[0]}
                    alt={`${project.title} preview`}
                    compact
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-lg border border-[#273244] bg-[#0B0F19]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#A3E635] backdrop-blur">
                      {project.number}
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium backdrop-blur ${
                        project.status === 'Completed'
                          ? 'border-[#A3E635]/30 bg-[#0B0F19]/90 text-[#A3E635]'
                          : 'border-[#8B5CF6]/40 bg-[#0B0F19]/90 text-[#C4B5FD]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </Link>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3">
                    <p className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#F9FAFB] group-hover:text-[#A3E635] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#9CA3AF] leading-relaxed mb-5">
                    {project.shortDescription}
                  </p>

                  {/* Key Capabilities Preview */}
                  <ul className="space-y-1.5 mb-6 text-xs text-[#D1D5DB]">
                    {project.keyFeatures.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-[#A3E635] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-auto pt-4 border-t border-[#273244]/80">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#273244] bg-[#0B0F19] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3E635] px-4 py-2 text-xs font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="rounded-lg border border-[#273244] bg-[#0B0F19] p-2 text-[#9CA3AF] hover:text-[#F9FAFB] hover:border-[#A3E635]/40 transition-colors"
                          >
                            <FaGithub className="h-4 w-4" />
                          </a>
                        ) : (
                          <span
                            title="GitHub repository link configurable in src/data/projects.ts"
                            className="rounded-lg border border-[#273244]/60 bg-[#0B0F19]/50 p-2 text-[#4B5563] cursor-not-allowed"
                          >
                            <FaGithub className="h-4 w-4" />
                          </span>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="rounded-lg border border-[#273244] bg-[#0B0F19] p-2 text-[#9CA3AF] hover:text-[#F9FAFB] hover:border-[#A3E635]/40 transition-colors"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
