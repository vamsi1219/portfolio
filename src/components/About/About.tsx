import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-[#273244]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          subtitle="Focused on building clean, scalable web and mobile applications that solve real-world problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative & Focus Areas */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/70 p-6 sm:p-8 space-y-4">
              {profileData.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-[#273244]">
                <h3 className="text-sm font-mono uppercase tracking-wider text-[#9CA3AF] mb-4">
                  Core Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {profileData.about.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 text-sm text-[#F9FAFB]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#A3E635] shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Career Interests */}
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/50 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F9FAFB] mb-3">
                <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                <span>Career Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileData.careerInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-[#273244] bg-[#0B0F19] px-3 py-1.5 text-xs font-medium text-[#D1D5DB]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {profileData.about.highlightCards.map((card, idx) => (
              <Reveal key={card.label} delay={idx * 0.08}>
                <div className="group rounded-2xl border border-[#273244] bg-[#111827]/80 p-5 sm:p-6 hover:border-[#A3E635]/50 transition-all duration-300">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                    {card.label}
                  </span>
                  <p className="mt-1.5 text-xl sm:text-2xl font-bold text-[#F9FAFB] group-hover:text-[#A3E635] transition-colors">
                    {card.value}
                  </p>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
