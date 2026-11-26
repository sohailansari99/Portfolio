import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Github } from '../ui/Icons';
import { portfolioData } from '../../data/portfolio';
import { SectionDepth } from '../ui/SectionDepth';

/**
 * A liveUrl/githubUrl is "missing" when it is empty or a placeholder
 * (bare domain root, or a GitHub profile without a repo path). We must
 * never fabricate URLs, so these rows render a disabled button instead.
 */
function isPlaceholderUrl(url?: string): boolean {
  if (!url) return true;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');
    const segments = u.pathname.split('/').filter(Boolean);
    if (host === 'render.com' && segments.length === 0) return true;
    if (host === 'github.com' && segments.length < 2) return true;
    return false;
  } catch {
    return true;
  }
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionDepth index={3} id="projects" className="py-24 md:py-32 border-b border-line relative overflow-hidden scroll-mt-24">
      {/* Ghost number */}
      <div className="absolute top-32 -left-10 select-none pointer-events-none hidden lg:block">
        <span className="ghost-number">03</span>
      </div>

      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto relative">
        {/* Section header */}
        <div className={`flex items-center gap-4 mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <span className="mono text-accent">03 /</span>
          <h2 className="display-lg font-display">Featured Projects</h2>
        </div>

        <div className="flex flex-col border-t border-line">
          {portfolioData.projects.map((project, index) => {
            return (
            <div
              key={project.slug}
              className={`project-row relative group border-b border-line py-10 px-4 -mx-4 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[rgba(var(--project-hover-rgb,185,74,42),0.07)] hover:translate-y-[-2px] ${
                isVisible ? 'opacity-100 translate-y-0' : ''
              }`}
              style={{ transitionDelay: `${80 + index * 80}ms` }}
            >
              {/* Stretched link — the whole row is one clickable area.
                  The <Link> holds the title as a real <a>; its ::after
                  (see .project-row-link::after in index.css) covers the row. */}
              <Link
                to={`/projects/${project.slug}`}
                className="project-row-link"
                aria-label={`View ${project.title}`}
              >
                <span className="sr-only">{project.title}</span>
              </Link>

              <div className="grid md:grid-cols-12 items-start gap-6 relative z-10 pointer-events-none">
                <div className="md:col-span-1 mono text-muted text-sm mt-1">
                  0{index + 1}
                </div>

                <div className="md:col-span-5 flex flex-col gap-2">
                  <div className="project-row-title text-2xl md:text-3xl font-display font-medium transition-colors duration-200 inline-flex items-center gap-2 w-fit group-hover:text-[var(--project-hover)] group-focus-within:text-[var(--project-hover)]">
                    {project.title}
                    <ArrowUpRight className="project-row-arrow w-5 h-5 group-hover:text-[var(--project-hover)] group-focus-within:text-[var(--project-hover)]" aria-hidden="true" />
                  </div>
                  <p className="text-muted text-base max-w-md leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-wrap gap-2 pt-1">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span key={tag} className="mono text-[10px] px-3 py-1.5 bg-surface-2 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="md:col-span-3 flex items-center justify-end gap-6">
                  <span className="mono text-muted">{project.year}</span>
                  <div className="flex items-center gap-4">
                    <ExternalLinkAction
                      href={isPlaceholderUrl(project.demo) ? undefined : project.demo}
                      title={isPlaceholderUrl(project.demo) ? 'Link coming soon' : `Live demo: ${project.title}`}
                    />
                    <GithubAction
                      href={isPlaceholderUrl(project.github) ? undefined : project.github}
                      title={isPlaceholderUrl(project.github) ? 'Link coming soon' : `GitHub repository: ${project.title}`}
                    />
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </SectionDepth>
  );
}

/* ─── Action button helpers ───
   Live Demo and GitHub are separate <a target="_blank"> with z-20
   so they stay clickable above the row's stretched link. When the
   URL is missing/placeholder, render a disabled button with a tooltip. */

function ExternalLinkAction({ href, title }: { href?: string; title: string }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="row-action-link text-muted hover:text-[var(--project-hover)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
        aria-label={title}
      >
        <ExternalLink size={18} />
      </a>
    );
  }
  return (
    <button
      disabled
      className="row-action-link text-muted/40 cursor-not-allowed"
      aria-disabled="true"
      aria-label={title}
      title={title}
    >
      <ExternalLink size={18} />
    </button>
  );
}

function GithubAction({ href, title }: { href?: string; title: string }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="row-action-link text-muted hover:text-[var(--project-hover)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
        aria-label={title}
      >
        <Github size={18} />
      </a>
    );
  }
  return (
    <button
      disabled
      className="row-action-link text-muted/40 cursor-not-allowed"
      aria-disabled="true"
      aria-label={title}
      title={title}
    >
      <Github size={18} />
    </button>
  );
}
