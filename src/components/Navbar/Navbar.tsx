import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../../data/profile';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useActiveSection } from '../../hooks/useActiveSection';

interface NavbarProps {
  onDownloadResume: () => void;
}

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const sectionIds = navLinks.map((link) => link.id);

export const Navbar: React.FC<NavbarProps> = ({ onDownloadResume }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(sectionIds);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0F19]/85 backdrop-blur-md border-b border-[#273244]/80 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <div
        className="h-[2px] bg-gradient-to-r from-[#A3E635] to-[#8B5CF6] origin-left transition-transform duration-100"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-18"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#273244] bg-[#111827] font-display text-sm font-bold text-[#A3E635] group-hover:border-[#A3E635]/60 transition-colors">
            {profileData.monogram}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#F9FAFB] group-hover:text-[#A3E635] transition-colors">
            {profileData.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#A3E635]'
                    : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#A3E635]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {profileData.contact.githubUrl ? (
            <a
              href={profileData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="rounded-lg p-2 text-[#9CA3AF] hover:bg-[#111827] hover:text-[#F9FAFB] transition-colors"
            >
              <FaGithub className="h-4.5 w-4.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('github')}
              aria-label="GitHub Showcase"
              title="Configure GitHub URL in src/data/profile.ts"
              className="rounded-lg p-2 text-[#9CA3AF] hover:bg-[#111827] hover:text-[#F9FAFB] transition-colors"
            >
              <FaGithub className="h-4.5 w-4.5" />
            </button>
          )}

          {profileData.contact.linkedinUrl ? (
            <a
              href={profileData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-lg p-2 text-[#9CA3AF] hover:bg-[#111827] hover:text-[#F9FAFB] transition-colors"
            >
              <FaLinkedin className="h-4.5 w-4.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              aria-label="LinkedIn Contact Placeholder"
              title="Configure LinkedIn URL in src/data/profile.ts"
              className="rounded-lg p-2 text-[#9CA3AF] hover:bg-[#111827] hover:text-[#F9FAFB] transition-colors"
            >
              <FaLinkedin className="h-4.5 w-4.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-all active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden rounded-xl border border-[#273244] bg-[#111827] p-2 text-[#F9FAFB] hover:border-[#A3E635]/50 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#273244] bg-[#0B0F19]/95 backdrop-blur-xl px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#A3E635]/10 text-[#A3E635]'
                      : 'text-[#9CA3AF] hover:bg-[#111827] hover:text-[#F9FAFB]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-[#273244] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('github')}
                aria-label="GitHub"
                className="rounded-lg border border-[#273244] bg-[#111827] p-2.5 text-[#9CA3AF] hover:text-[#F9FAFB]"
              >
                <FaGithub className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                aria-label="LinkedIn"
                className="rounded-lg border border-[#273244] bg-[#111827] p-2.5 text-[#9CA3AF] hover:text-[#F9FAFB]"
              >
                <FaLinkedin className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadResume();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#0B0F19]"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
