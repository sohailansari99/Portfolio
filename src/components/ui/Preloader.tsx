import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

interface PreloaderProps {
  children: ReactNode;
}

export function Preloader({ children }: PreloaderProps) {
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const [isLoading, setIsLoading] = useState(true);
  // Derive showContent from isLoading — avoids sync setState cascade
  const showContent = !isLoading;

  useEffect(() => {
    // Skip preloader on repeat visits
    const visited = sessionStorage.getItem('portfolio_visited');
    if (visited || prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    // Show preloader for max ~1.5s
    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem('portfolio_visited', 'true');
    }, 1200);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-[9999] bg-bg flex items-center justify-center"
          >
            <div className="relative">
              {/* SA Monogram with SVG stroke animation */}
              <svg
                width="120"
                height="60"
                viewBox="0 0 120 60"
                className="w-24 md:w-32"
              >
                {/* A path for S */}
                <motion.path
                  initial={{ strokeDashoffset: 100, opacity: 0 }}
                  animate={{ strokeDashoffset: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  d="M 50 15 Q 30 15 30 30 Q 30 45 50 45 Q 70 45 70 30 Q 70 20 60 15"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* A path for A */}
                <motion.path
                  initial={{ strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
                  d="M 75 45 L 90 15 L 105 45 M 80 35 L 100 35"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center mt-12">
                <span className="mono text-xs text-muted">Loading</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContent && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
