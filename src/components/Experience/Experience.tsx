import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Info } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-[#273244]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Professional Journey"
          subtitle="1.8 years of hands-on software development across frontend engineering, mobile apps, API integration, and backend exposure."
        />

        <div className="relative pl-6 sm:pl-10 space-y-10 before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#A3E635] before:via-[#8B5CF6]/60 before:to-transparent">
          {experienceData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.1}>
              <article className="relative rounded-2xl border border-[#273244] bg-[#111827]/80 p-6 sm:p-8 shadow-xl shadow-black/20">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A3E635] bg-[#0B0F19]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#A3E635]" />
                </span>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#273244]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold text-[#F9FAFB]">
                        {item.jobTitle}
                      </h3>
                      {item.isPlaceholder && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                          <Info className="h-3 w-3" />
                          Editable Details
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm sm:text-base font-medium text-[#A3E635]">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      <span>{item.companyName}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs sm:text-sm text-[#9CA3AF]">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#A3E635]" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                  {item.summary}
                </p>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF] mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#A3E635] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements Placeholder */}
                {item.achievements.length > 0 && (
                  <div className="mt-6 rounded-xl border border-[#273244] bg-[#0B0F19]/80 p-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8B5CF6] mb-2">
                      Technical Achievements
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#9CA3AF]">
                      {item.achievements.map((ach) => (
                        <li key={ach}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#273244] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
