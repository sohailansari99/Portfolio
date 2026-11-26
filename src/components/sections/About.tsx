import { useRef, useEffect, useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { AnimatedCount } from '../ui/AnimatedCount';
import { Github, Linkedin } from '../ui/Icons';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { SectionDepth } from '../ui/SectionDepth';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionDepth index={1} id="about" className="py-24 md:py-32 border-b border-line relative overflow-hidden scroll-mt-24">
      {/* Ghost number */}
      <div className="absolute top-20 -right-10 select-none pointer-events-none hidden lg:block">
        <span className="ghost-number">01</span>
      </div>

      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto relative">
        {/* Section header */}
        <div className={`flex items-center gap-4 mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
          <span className="mono text-accent">01 /</span>
          <h2 className="display-lg font-display">About Me</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-start" ref={ref}>
          {/* Text */}
          <div className={`md:col-span-7 transition-all duration-700 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <p className="text-xl md:text-2xl leading-relaxed text-muted font-sans max-w-[65ch]">
              {portfolioData.about.text}
            </p>
          </div>

          {/* Stats + Socials — single column below */}
          <div className={`md:col-span-5 md:col-start-8 flex flex-col gap-8 transition-all duration-700 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            {/* Stat strip */}
            <div className="grid grid-cols-2 gap-6">
              {portfolioData.about.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-display font-semibold text-accent" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1 }}>
                    <AnimatedCount target={stat.value} suffix={stat.suffix || ''} />
                  </span>
                  <span className="mono text-muted text-[11px] uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Social row */}
            <div className="flex items-center gap-6 pt-4 border-t border-line">
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={portfolioData.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                aria-label="LeetCode profile (opens in a new tab)"
              >
                <SiLeetcode size={16} /> LeetCode
              </a>
              <a
                href={portfolioData.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                aria-label="HackerRank profile (opens in a new tab)"
              >
                <SiHackerrank size={16} /> HackerRank
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionDepth>
  );
}
