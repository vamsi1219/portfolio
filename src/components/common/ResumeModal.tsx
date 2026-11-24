import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X, FolderPlus, CheckCircle2 } from 'lucide-react';
import { profileData } from '../../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#273244] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A3E635]/10 text-[#A3E635] border border-[#A3E635]/20">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-lg font-semibold text-[#F9FAFB]"
                  >
                    Resume Configuration
                  </h3>
                  <p className="text-xs text-[#9CA3AF]">Local PDF Placeholder</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume configuration dialog"
                className="rounded-lg p-1.5 text-[#9CA3AF] hover:bg-[#1F2937] hover:text-[#F9FAFB] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm text-[#9CA3AF] leading-relaxed">
              <p>
                No resume PDF has been attached yet. To enable one-click PDF
                downloads without broken links:
              </p>
              <div className="rounded-xl border border-[#273244] bg-[#0B0F19] p-4 space-y-2.5 font-mono text-xs">
                <div className="flex items-start gap-2.5 text-[#F9FAFB]">
                  <FolderPlus className="h-4 w-4 text-[#A3E635] shrink-0 mt-0.5" />
                  <span>
                    1. Place your PDF at{' '}
                    <code className="text-[#A3E635]">
                      public/resume/{profileData.resume.fileName}
                    </code>
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-[#F9FAFB]">
                  <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>
                    2. Set{' '}
                    <code className="text-[#8B5CF6]">
                      resume.isConfigured: true
                    </code>{' '}
                    in <code className="text-[#9CA3AF]">src/data/profile.ts</code>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#A3E635] px-4 py-2 text-sm font-semibold text-[#0B0F19] hover:bg-[#bef264] transition-colors"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
