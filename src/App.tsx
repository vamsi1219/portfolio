import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { profileData } from './data/profile';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { Home } from './pages/Home/Home';
import { ProjectDetails } from './pages/ProjectDetails/ProjectDetails';

export const App: React.FC = () => {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const key = 'portfolio_visit_logged';
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');

    fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: window.location.pathname,
        referrer: document.referrer || 'direct',
      }),
    }).catch(() => {
      // Non-blocking: ignore in local Vite dev without Vercel functions
    });
  }, []);

  const handleDownloadResume = () => {
    if (profileData.resume.isConfigured) {
      const link = document.createElement('a');
      link.href = profileData.resume.filePath;
      link.download = profileData.resume.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-[#0B0F19] text-[#F9FAFB]">
            <Navbar onDownloadResume={handleDownloadResume} />

            <div className="flex-1">
              <Routes>
                <Route
                  path="/"
                  element={<Home onDownloadResume={handleDownloadResume} />}
                />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route
                  path="*"
                  element={<Home onDownloadResume={handleDownloadResume} />}
                />
              </Routes>
            </div>

            <Footer />

            <ResumeModal
              isOpen={resumeModalOpen}
              onClose={() => setResumeModalOpen(false)}
            />
          </div>
          <Analytics />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
