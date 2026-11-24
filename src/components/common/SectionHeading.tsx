import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl mb-12 md:mb-16 ${alignClasses}`}>
      <div
        className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A3E635] mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F9FAFB]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
