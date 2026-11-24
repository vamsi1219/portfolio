import { useEffect, useState } from 'react';

export function useScrollProgress(): { progress: number; isScrolled: boolean } {
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const calculated = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setProgress(calculated);
      setIsScrolled(scrollTop > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { progress, isScrolled };
}
