import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaDocker,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiSpringboot,
  SiMysql,
  SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Database, Webhook } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

const iconMap: Record<string, { icon: React.ReactNode; color: string }> = {
  html5: { icon: <FaHtml5 className="h-5 w-5" />, color: 'text-[#E34F26]' },
  css3: { icon: <FaCss3Alt className="h-5 w-5" />, color: 'text-[#1572B6]' },
  javascript: { icon: <FaJs className="h-5 w-5" />, color: 'text-[#F7DF1E]' },
  typescript: { icon: <SiTypescript className="h-5 w-5" />, color: 'text-[#3178C6]' },
  react: { icon: <FaReact className="h-5 w-5" />, color: 'text-[#61DAFB]' },
  'react-native': { icon: <FaReact className="h-5 w-5" />, color: 'text-[#38BDF8]' },
  tailwind: { icon: <SiTailwindcss className="h-5 w-5" />, color: 'text-[#06B6D4]' },
  java: { icon: <FaJava className="h-5 w-5" />, color: 'text-[#F89820]' },
  'spring-boot': { icon: <SiSpringboot className="h-5 w-5" />, color: 'text-[#6DB33F]' },
  'rest-apis': { icon: <Webhook className="h-5 w-5" />, color: 'text-[#A3E635]' },
  jdbc: { icon: <Database className="h-5 w-5" />, color: 'text-[#8B5CF6]' },
  mysql: { icon: <SiMysql className="h-5 w-5" />, color: 'text-[#4479A1]' },
  git: { icon: <FaGitAlt className="h-5 w-5" />, color: 'text-[#F05032]' },
  github: { icon: <FaGithub className="h-5 w-5" />, color: 'text-[#F9FAFB]' },
  vscode: { icon: <VscVscode className="h-5 w-5" />, color: 'text-[#007ACC]' },
  docker: { icon: <FaDocker className="h-5 w-5" />, color: 'text-[#2496ED]' },
  postman: { icon: <SiPostman className="h-5 w-5" />, color: 'text-[#FF6C37]' },
};

export const Skills: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-[#273244]/50 bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Technologies I Work With"
          subtitle="Core languages, frameworks, databases, and developer tools I use to build web and mobile applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, catIdx) => (
            <Reveal key={category.id} delay={catIdx * 0.07}>
              <div className="h-full rounded-2xl border border-[#273244] bg-[#111827]/75 p-6 sm:p-7 hover:border-[#273244] transition-colors">
                <div className="mb-5">
                  <h3 className="text-xl font-bold text-[#F9FAFB]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    {category.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.items.map((skill) => {
                    const iconEntry = iconMap[skill.iconKey];
                    return (
                      <motion.div
                        key={skill.id}
                        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="group flex items-center gap-3 rounded-xl border border-[#273244] bg-[#0B0F19]/90 px-3.5 py-3 hover:border-[#A3E635]/50 hover:bg-[#0B0F19] transition-colors"
                      >
                        <span
                          className={`shrink-0 ${
                            iconEntry?.color ?? 'text-[#A3E635]'
                          } transition-transform duration-200 group-hover:scale-110`}
                          aria-hidden="true"
                        >
                          {iconEntry?.icon}
                        </span>
                        <span className="text-sm font-medium text-[#E5E7EB] group-hover:text-[#F9FAFB] truncate">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
