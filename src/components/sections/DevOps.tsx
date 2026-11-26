import { useRef, useEffect, useState } from 'react';
import { GitBranch, Box, Cloud, Server } from 'lucide-react';
import { SectionDepth } from '../ui/SectionDepth';

const pipelineSteps = [
  { icon: GitBranch, label: 'Code', detail: 'Git, GitHub Workflow' },
  { icon: Box, label: 'Build', detail: 'Docker Containers' },
  { icon: Cloud, label: 'Deploy', detail: 'Render / OCI' },
  { icon: Server, label: 'Run', detail: 'Env Config & Logs' },
];

const devopsDetails = [
  { label: 'Version Control', value: 'Git/GitHub workflow, structured branching, conventional commits' },
  { label: 'Containers', value: 'Docker fundamentals, containerizing MERN applications' },
  { label: 'Deployment', value: 'Production deployments hosted on Render with automated builds' },
  { label: 'Cloud Infrastructure', value: 'Oracle Cloud Infrastructure (OCI); Certified AI Foundations & Data Platform' },
  { label: 'Specialized Training', value: 'AI-Driven MERN Stack Bootcamp with DevOps at LPU' },
];

export function DevOps() {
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
    <SectionDepth index={4} id="devops" className="py-24 border-b border-line scroll-mt-24">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className={`flex items-center gap-4 mb-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <span className="mono text-accent">04 /</span>
          <h2 className="display-lg font-display">DevOps & Deployment</h2>
        </div>

        <p className={`text-lg text-muted max-w-xl mb-16 leading-relaxed transition-all duration-700 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          How I ship. An engineered approach to software delivery, from source code to live environments.
        </p>

        {/* Pipeline Graphic */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {pipelineSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className={`relative p-6 bg-surface border border-line rounded-xl flex flex-col items-start transition-all duration-500 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'
                }`}
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                <div className="p-3 bg-surface-2 rounded-lg mb-4 text-accent">
                  <Icon size={22} />
                </div>
                <span className="mono text-xs text-muted mb-1">Step 0{index + 1}</span>
                <h3 className="font-display text-xl font-medium mb-1">{step.label}</h3>
                <span className="text-xs text-muted font-mono">{step.detail}</span>

                {index < pipelineSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-[1px] bg-line z-10" />
                )}
              </div>
            );
          })}
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {devopsDetails.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col border-b border-line pb-4 transition-all duration-500 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'
              }`}
              style={{ transitionDelay: `${200 + index * 60}ms` }}
            >
              <span className="mono text-accent mb-1 text-xs uppercase tracking-wider">{item.label}</span>
              <span className="text-base font-sans">{item.value}</span>
            </div>
          ))}
        </div>

        <div className={`p-4 bg-surface-2/50 border border-line rounded-lg inline-block transition-all duration-700 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <p className="mono text-xs text-muted">
            Note: This portfolio is containerized and deployed through a GitHub Actions CI/CD pipeline.
          </p>
        </div>
      </div>
    </SectionDepth>
  );
}
