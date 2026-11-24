import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { profileData } from '../../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleQuickNav = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#273244] bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#273244] bg-[#111827] font-display text-sm font-bold text-[#A3E635]">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#F9FAFB]">
                  {profileData.name}
                </p>
                <p className="text-xs text-[#9CA3AF]">{profileData.title}</p>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#9CA3AF]">
            {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleQuickNav(item);
                  }}
                  className="capitalize hover:text-[#A3E635] transition-colors"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          {/* Social & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={profileData.contact.githubUrl || '#github'}
              target={profileData.contact.githubUrl ? '_blank' : undefined}
              rel={profileData.contact.githubUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!profileData.contact.githubUrl) {
                  e.preventDefault();
                  handleQuickNav('github');
                }
              }}
              aria-label="GitHub"
              className="rounded-lg border border-[#273244] bg-[#111827] p-2.5 text-[#9CA3AF] hover:border-[#A3E635]/50 hover:text-[#F9FAFB] transition-colors"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={profileData.contact.linkedinUrl || '#contact'}
              target={profileData.contact.linkedinUrl ? '_blank' : undefined}
              rel={profileData.contact.linkedinUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!profileData.contact.linkedinUrl) {
                  e.preventDefault();
                  handleQuickNav('contact');
                }
              }}
              aria-label="LinkedIn"
              className="rounded-lg border border-[#273244] bg-[#111827] p-2.5 text-[#9CA3AF] hover:border-[#A3E635]/50 hover:text-[#F9FAFB] transition-colors"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={
                profileData.contact.isEmailConfigured
                  ? `mailto:${profileData.contact.email}`
                  : '#contact'
              }
              onClick={(e) => {
                if (!profileData.contact.isEmailConfigured) {
                  e.preventDefault();
                  handleQuickNav('contact');
                }
              }}
              aria-label="Email"
              className="rounded-lg border border-[#273244] bg-[#111827] p-2.5 text-[#9CA3AF] hover:border-[#A3E635]/50 hover:text-[#F9FAFB] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[#273244] bg-[#111827] px-3 py-2 text-xs font-medium text-[#9CA3AF] hover:border-[#A3E635]/50 hover:text-[#A3E635] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#273244]/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>
            © {year} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#6B7280]">
            Built with React, TypeScript, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};
