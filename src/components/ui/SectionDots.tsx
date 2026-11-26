import { useEffect, useState } from 'react';

interface SectionDotsProps {
  className?: string;
}

/**
 * SectionDots displays a floating vertical indicator on the right edge
 * showing the current section, clickable to jump to that section.
 * Respects prefers-reduced-motion.
 */
export function SectionDots({ className }: SectionDotsProps = {}) {
  const [activeSection, setActiveSection] = useState<'home' | 'about' | 'skills' | 'projects' | 'devops' | 'experience' | 'education' | 'certifications' | 'contact'>('home');

  // Determine active section based on scroll position
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sections = ['home', 'about', 'skills', 'projects', 'devops', 'experience', 'education', 'certifications', 'contact'];
    const scrollY = window.scrollY || window.pageYOffset;
    const viewportHeight = window.innerHeight;

    // Find which section is most visible
    let lastSection = 'home';
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        const sectionTop = element.offsetTop;
        const sectionBottom = sectionTop + element.offsetHeight;
        // Section is active if its top is in the upper half of viewport
        if (scrollY >= sectionTop - viewportHeight / 2 && scrollY < sectionBottom) {
          lastSection = sectionId as typeof lastSection;
        }
      }
    });

    setActiveSection(lastSection as typeof activeSection);
  }, []);

  // Handle dot clicks
  const handleDotClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const win = window as unknown as { lenis?: { scrollTo: (target: string, options: { offset: number }) => void } };
      if (win.lenis) {
        win.lenis.scrollTo(`#${sectionId}`, { offset: -80 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveSection(sectionId as typeof activeSection);
  };

  // Reduced motion check
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mql.matches) {
      // In reduced motion, just keep the first section active
      setActiveSection('home');
    }
  }, []);

  return (
    <div
      className={`fixed right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2 ${className || ''}`}
      aria-label="Section navigation"
    >
      {['home', 'about', 'skills', 'projects', 'devops', 'experience', 'education', 'certifications', 'contact'].map((id) => (
        <button
          key={id}
          className={`w-2 h-2 rounded-full bg-${activeSection === id ? 'accent' : 'bg-muted'} transition-colors duration-300 ease-out ${
            activeSection === id ? 'scale-125' : 'scale-100'
          } hover:bg-${activeSection === id ? 'accent-200' : 'bg-accent-200'} focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`}
          onClick={() => handleDotClick(id)}
          aria-label={`Go to ${id} section`}
        />
      ))}
    </div>
  );
}