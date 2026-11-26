import { useMemo } from 'react';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { portfolioData } from '../../data/portfolio';

export function Footer() {
  // Hoist impure Date call out of render
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="py-12 border-t border-line">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-semibold text-lg">
            {portfolioData.name}
          </span>
          <span className="mono text-muted">
            © {currentYear} — Built with React & R3F
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:gap-8">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mono hover:text-accent transition-colors"
            aria-label="GitHub profile (opens in a new tab)"
          >
            GitHub
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mono hover:text-accent transition-colors"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="mono hover:text-accent transition-colors"
            aria-label="LeetCode profile (opens in a new tab)"
          >
            <SiLeetcode size={14} /> LeetCode
          </a>
          <a
            href={portfolioData.socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            className="mono hover:text-accent transition-colors"
            aria-label="HackerRank profile (opens in a new tab)"
          >
            <SiHackerrank size={14} /> HackerRank
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mono hover:text-accent transition-colors"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
