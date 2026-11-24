import React from 'react';
import { Helmet } from 'react-helmet-async';
import { profileData } from '../../data/profile';
import { Hero } from '../../components/Hero/Hero';
import { About } from '../../components/About/About';
import { Skills } from '../../components/Skills/Skills';
import { Projects } from '../../components/Projects/Projects';
import { Experience } from '../../components/Experience/Experience';
import { GitHubShowcase } from '../../components/GitHub/GitHubShowcase';
import { Contact } from '../../components/Contact/Contact';

interface HomeProps {
  onDownloadResume: () => void;
}

export const Home: React.FC<HomeProps> = ({ onDownloadResume }) => {
  return (
    <>
      <Helmet>
        <title>{profileData.seo.title}</title>
        <meta name="description" content={profileData.seo.description} />
        <link rel="canonical" href={profileData.seo.siteUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={profileData.seo.title} />
        <meta property="og:description" content={profileData.seo.description} />
        <meta property="og:url" content={profileData.seo.siteUrl} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={profileData.seo.title} />
        <meta name="twitter:description" content={profileData.seo.description} />
      </Helmet>

      <main>
        <Hero onDownloadResume={onDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <GitHubShowcase />
        <Contact />
      </main>
    </>
  );
};
