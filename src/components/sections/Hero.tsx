import { portfolioData } from '../../data/portfolio';
import { HeroScene } from '../ui/HeroScene';
import { Mail, ArrowRight } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { SectionDepth } from '../ui/SectionDepth';
import { scrollToSection } from '../../constants/section-ids';

export function Hero() {
  return (
    <SectionDepth index={0} id="home" className="min-h-screen flex items-center pt-24 pb-16 border-b border-line scroll-mt-0">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto grid md:grid-cols-12 gap-12 items-center w-full">
        <div className="md:col-span-7 flex flex-col gap-6">
          {/* Status badge */}
          <div className="flex items-center gap-2 mono text-[11px] uppercase tracking-widest text-muted">
            <span className="w-2 h-2 rounded-full bg-support animate-pulse" />
            Available for internships &amp; entry-level roles
          </div>

          {/* Main headline — display-hero scale */}
          <h1 className="display-hero">
            Full stack engineering, from first commit to{' '}
            <span className="accent-italic">production</span>.
          </h1>

          {/* Subheadline / lede */}
          <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
            {portfolioData.hero.subheadline}
          </p>

          {/* CTA Buttons — pill-shaped */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 h-12 px-8 bg-accent text-white font-sans text-sm font-medium rounded-full hover:bg-accent/90 transition-all duration-200"
            >
              View Projects <ArrowRight size={16} />
            </button>
            <a
              href={portfolioData.resumeUrl}
              download
              className="inline-flex items-center gap-2 h-12 px-8 border border-line font-sans text-sm font-medium rounded-full hover:border-accent/40 hover:bg-accent/5 transition-all duration-200"
            >
              Download Resume
            </a>
          </div>

          {/* Facts row */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-6 border-t border-line mt-2">
            {portfolioData.hero.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col">
                <span className="mono text-[10px] text-muted">{fact.label}</span>
                {fact.link ? (
                  <a
                    href={fact.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm font-medium hover:text-accent transition-colors inline-flex items-center gap-1"
                    aria-label={`${fact.value} (${fact.label}, opens in a new tab)`}
                  >
                    {fact.value}
                  </a>
                ) : (
                  <span className="font-sans text-sm font-medium">{fact.value}</span>
                )}
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex gap-6 items-center text-muted pt-2">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1.5 mono text-xs"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1.5 mono text-xs"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={portfolioData.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1.5 mono text-xs"
              aria-label="LeetCode profile (opens in a new tab)"
            >
              <SiLeetcode size={16} /> LeetCode
            </a>
            <a
              href={portfolioData.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors flex items-center gap-1.5 mono text-xs"
              aria-label="HackerRank profile (opens in a new tab)"
            >
              <SiHackerrank size={16} /> HackerRank
            </a>
            <a
              href={`mailto:${portfolioData.email}`}
              className="hover:text-ink transition-colors flex items-center gap-1.5 mono text-xs"
              aria-label="Email me"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        {/* 3D Scene */}
        <div className="md:col-span-5">
          <HeroScene />
        </div>
      </div>
    </SectionDepth>
  );
}
