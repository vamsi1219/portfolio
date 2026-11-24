import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail, Terminal, Layers, Smartphone, Server } from 'lucide-react';
import { FaGithub, FaLinkedin, FaReact, FaJava } from 'react-icons/fa';
import { SiSpringboot, SiTypescript } from 'react-icons/si';
import { profileData } from '../../data/profile';

interface HeroProps {
  onDownloadResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDownloadResume }) => {
  const shouldReduceMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Ambient Glows */}
      <div
        className="pointer-events-none absolute top-20 -left-32 h-96 w-96 rounded-full bg-[#A3E635]/8 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -right-32 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability & Experience Pills */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3.5 py-1 text-xs font-medium text-[#A3E635]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A3E635] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A3E635]" />
                </span>
                {profileData.availability.status}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#273244] bg-[#111827] px-3.5 py-1 text-xs font-mono text-[#9CA3AF]">
                Experience: <strong className="ml-1 text-[#F9FAFB]">{profileData.experienceYears}</strong>
              </span>
            </motion.div>

            {/* Intro & Main Headline */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#A3E635] uppercase">
                {profileData.hero.greeting}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F9FAFB] leading-[1.1]">
                Building Digital Experiences{' '}
                <span className="bg-gradient-to-r from-[#A3E635] via-[#bef264] to-[#8B5CF6] bg-clip-text text-transparent">
                  That Make an Impact.
                </span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
                {profileData.hero.subheadline}
              </p>
            </motion.div>

            {/* Core Stack Highlight */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-[#D1D5DB]"
            >
              {profileData.hero.highlightTechnologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="rounded-lg border border-[#273244] bg-[#111827]/80 px-3 py-1.5">
                    {tech}
                  </span>
                  {idx < profileData.hero.highlightTechnologies.length - 1 && (
                    <span className="text-[#4B5563]" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-all shadow-lg shadow-[#A3E635]/10 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[#273244] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F9FAFB] hover:border-[#A3E635]/60 hover:text-[#A3E635] transition-all active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#273244] bg-transparent px-5 py-3 text-sm font-semibold text-[#D1D5DB] hover:bg-[#111827] hover:text-[#F9FAFB] transition-all active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-4 pt-2 text-sm text-[#9CA3AF]"
            >
              <a
                href={profileData.contact.githubUrl || '#github'}
                target={profileData.contact.githubUrl ? '_blank' : undefined}
                rel={profileData.contact.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!profileData.contact.githubUrl) {
                    e.preventDefault();
                    scrollTo('github');
                  }
                }}
                className="inline-flex items-center gap-2 hover:text-[#A3E635] transition-colors"
              >
                <FaGithub className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="h-3 w-px bg-[#273244]" aria-hidden="true" />
              <a
                href={profileData.contact.linkedinUrl || '#contact'}
                target={profileData.contact.linkedinUrl ? '_blank' : undefined}
                rel={profileData.contact.linkedinUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!profileData.contact.linkedinUrl) {
                    e.preventDefault();
                    scrollTo('contact');
                  }
                }}
                className="inline-flex items-center gap-2 hover:text-[#A3E635] transition-colors"
              >
                <FaLinkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Developer Architecture Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            {/* Floating Tech Badges */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-5 -left-4 z-20 items-center gap-2 rounded-xl border border-[#273244] bg-[#111827]/95 px-3 py-2 shadow-xl backdrop-blur"
            >
              <FaReact className="h-4 w-4 text-[#61DAFB]" />
              <span className="text-xs font-mono text-[#F9FAFB]">React & Native</span>
            </motion.div>

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [6, -6, 6] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -bottom-4 -right-3 z-20 items-center gap-2 rounded-xl border border-[#273244] bg-[#111827]/95 px-3 py-2 shadow-xl backdrop-blur"
            >
              <SiSpringboot className="h-4 w-4 text-[#6DB33F]" />
              <span className="text-xs font-mono text-[#F9FAFB]">Spring Boot</span>
            </motion.div>

            {/* Main Developer Terminal / Architecture Card */}
            <div className="rounded-2xl border border-[#273244] bg-[#111827]/90 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#273244] pb-3.5 mb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635]/80" />
                  <span className="ml-2 text-xs font-mono text-[#9CA3AF]">
                    developer.profile.ts
                  </span>
                </div>
                <Terminal className="h-4 w-4 text-[#A3E635]" />
              </div>

              <pre className="font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-[#D1D5DB]">
                <code>
                  <span className="text-[#8B5CF6]">const</span>{' '}
                  <span className="text-[#F9FAFB]">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-[#A3E635]">'Vamsi Koduri'</span>,{'\n'}
                  {'  '}role: <span className="text-[#A3E635]">'Full Stack Developer'</span>,{'\n'}
                  {'  '}experience: <span className="text-[#A3E635]">'1.8 Years'</span>,{'\n'}
                  {'  '}focus: [<span className="text-[#A3E635]">'Web'</span>,{' '}
                  <span className="text-[#A3E635]">'Mobile'</span>,{' '}
                  <span className="text-[#A3E635]">'APIs'</span>],{'\n'}
                  {'  '}stack: {'{\n'}
                  {'    '}frontend: [<span className="text-[#A3E635]">'React'</span>,{' '}
                  <span className="text-[#A3E635]">'React Native'</span>],{'\n'}
                  {'    '}backend: [<span className="text-[#A3E635]">'Java'</span>,{' '}
                  <span className="text-[#A3E635]">'Spring Boot'</span>],{'\n'}
                  {'    '}database: [<span className="text-[#A3E635]">'MySQL'</span>]{'\n'}
                  {'  }'}{'\n'}
                  {'}'};
                </code>
              </pre>

              {/* Architecture Layers Mini Grid */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[#273244] pt-4">
                <div className="rounded-xl border border-[#273244] bg-[#0B0F19] p-3 text-center">
                  <Layers className="mx-auto h-4 w-4 text-[#A3E635] mb-1" />
                  <p className="text-[11px] font-medium text-[#F9FAFB]">Web UI</p>
                  <p className="text-[10px] text-[#9CA3AF]">React / TS</p>
                </div>
                <div className="rounded-xl border border-[#273244] bg-[#0B0F19] p-3 text-center">
                  <Smartphone className="mx-auto h-4 w-4 text-[#8B5CF6] mb-1" />
                  <p className="text-[11px] font-medium text-[#F9FAFB]">Mobile</p>
                  <p className="text-[10px] text-[#9CA3AF]">React Native</p>
                </div>
                <div className="rounded-xl border border-[#273244] bg-[#0B0F19] p-3 text-center">
                  <Server className="mx-auto h-4 w-4 text-[#38BDF8] mb-1" />
                  <p className="text-[11px] font-medium text-[#F9FAFB]">Backend</p>
                  <p className="text-[10px] text-[#9CA3AF]">Java / Spring</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-[#9CA3AF]">
                <span className="flex items-center gap-1.5">
                  <SiTypescript className="h-3.5 w-3.5 text-[#3178C6]" />
                  TypeScript
                </span>
                <span className="flex items-center gap-1.5">
                  <FaJava className="h-3.5 w-3.5 text-[#F89820]" />
                  Java / REST
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
