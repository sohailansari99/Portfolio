import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { ExternalLink, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Github } from '../components/ui/Icons';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = portfolioData.projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 px-6 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-display mb-4">Project Not Found</h1>
        <Link to="/" className="mono text-accent">← Return Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-6">
      <Link to="/" className="mono text-muted hover:text-accent mb-8 inline-flex items-center gap-2 transition-colors">
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <header className="mb-12 border-b border-line pb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="mono text-accent">{project.period}</span>
          <span className="mono text-muted">•</span>
          <span className="mono text-muted">{project.year}</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-display mb-6">{project.title}</h1>
        <p className="text-xl text-muted font-sans mb-8 leading-relaxed">{project.overview}</p>

        <div className="flex flex-wrap gap-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-ink text-bg mono text-xs uppercase tracking-wider rounded-md hover:bg-accent transition-colors flex items-center gap-2"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-line mono text-xs uppercase tracking-wider rounded-md hover:bg-surface transition-colors flex items-center gap-2"
            >
              <Github size={14} /> GitHub Repository
            </a>
          )}
        </div>
      </header>

      {/* Browser mockup area */}
      <div className="w-full h-[400px] bg-surface border border-line rounded-md mb-16 flex items-center justify-center relative overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-10 bg-surface-2 border-b border-line flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-accent/40" />
          <div className="w-3 h-3 rounded-full bg-muted/40" />
          <div className="w-3 h-3 rounded-full bg-support/40" />
          <span className="mono text-[10px] text-muted ml-4">https://{project.slug}.render.com</span>
        </div>
        <div className="flex flex-col items-center gap-2 mt-8">
          <span className="font-display text-2xl text-ink">{project.title} Preview</span>
          <span className="mono text-xs text-muted">[Production Deployment Frame]</span>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-8 flex flex-col gap-12">
          {/* Key Features */}
          <section>
            <h2 className="text-3xl font-display mb-6">Key Features</h2>
            <div className="flex flex-col gap-4">
              {project.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-surface border border-line rounded-md">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                  <span className="font-sans text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section>
            <h2 className="text-3xl font-display mb-4">Architecture</h2>
            <p className="text-muted mb-6">{project.architecture.description}</p>
            <div className="p-6 bg-surface border border-line rounded-md flex flex-wrap items-center gap-4">
              {project.architecture.nodes.map((node, i) => (
                <div key={node} className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-surface-2 border border-line rounded-md mono text-xs">
                    {node}
                  </div>
                  {i < project.architecture.nodes.length - 1 && (
                    <span className="text-muted">→</span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Deployment & Challenges */}
          <section>
            <h2 className="text-3xl font-display mb-4">Deployment & Learnings</h2>
            <div className="p-6 bg-surface border border-line rounded-md flex flex-col gap-4">
              <div>
                <span className="mono text-accent block mb-1">Deployment</span>
                <p className="text-muted text-sm">{project.deployment}</p>
              </div>
              <div className="pt-4 border-t border-line">
                <span className="mono text-accent block mb-1">Challenges & Solutions</span>
                <p className="text-muted text-sm">{project.challenges}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-4 flex flex-col gap-8">
          <div className="p-6 bg-surface border border-line rounded-md">
            <h3 className="mono text-muted mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-surface-2 rounded-sm mono text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
