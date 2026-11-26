import { portfolioData } from '../../data/portfolio';
import { SectionDepth } from '../ui/SectionDepth';

export function Experience() {
  return (
    <SectionDepth index={5} id="experience" className="py-24 border-b border-line scroll-mt-24">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="mono text-accent">05 /</span>
          <h2 className="display-lg font-display">Experience & Training</h2>
        </div>

        <div className="relative max-w-3xl ml-4 md:ml-32">
          {/* Timeline Line */}
          <div className="absolute top-0 left-0 w-[1px] h-full bg-line" />
          <div
            className="absolute top-0 left-0 w-[1px] h-full bg-accent origin-top"
            style={{ transform: 'scaleY(1)', transformOrigin: 'top', transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {portfolioData.experience.map((exp, index) => (
            <div
              key={exp.role}
              className={`relative pl-8 md:pl-12 pb-12 last:pb-0 transition-all duration-600 ease-out opacity-100 translate-x-0`}
              style={{ transitionDelay: `${100 + index * 100}ms` }}
            >
              {/* Dot */}
              <div className="absolute top-1.5 left-[-4px] w-2 h-2 rounded-full bg-accent" />

              <span className="mono text-muted mb-2 block text-xs">{exp.period}</span>
              <h3 className="display-md font-display font-medium mb-1">{exp.role}</h3>
              <h4 className="text-accent font-sans text-sm mb-4">{exp.company}</h4>

              <ul className="flex flex-col gap-2">
                {exp.details.map((detail, i) => (
                  <li key={i} className="text-muted text-sm flex items-start gap-2">
                    <span className="text-accent font-mono text-xs mt-1">—</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SectionDepth>
  );
}