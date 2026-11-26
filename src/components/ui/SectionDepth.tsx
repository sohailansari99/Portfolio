import { useRef } from 'react';
import { useInView } from 'framer-motion';

interface SectionDepthProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  index: number;
}

/**
 * SectionDepth wraps each section with:
 * - Alternating bg/bg-2 backgrounds
 * - 1px hairline top border
 * - Accent line that draws across on scroll entry
 * - scroll-margin-top to prevent heading being hidden under navbar
 */
export function SectionDepth({ children, className = '', id, index }: SectionDepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <section
      ref={ref}
      id={id}
      className={`section-alt ${isEven ? 'depth-even' : 'depth-odd'} ${className}`}
      style={{
        borderTopColor: 'var(--line)',
        scrollMarginTop: '90px',
      }}
    >
      {/* Accent line — draws across on entry */}
      <div
        className="section-accent-line"
        style={{
          opacity: isInView ? 1 : 0,
          transition: 'opacity 0.6s ease-out',
        }}
      />
      {children}
    </section>
  );
}
