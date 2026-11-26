
import { portfolioData } from '../../data/portfolio';
import { SectionDepth } from '../ui/SectionDepth';

export function Certifications() {
  return (
    <SectionDepth index={7} className="py-24 border-b border-line scroll-mt-24" id="certifications">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="mono text-accent">07 /</span>
          <h2 className="display-lg font-display">Certifications & Achievements</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Certifications */}
          <div className="flex flex-col gap-6">
            <h3 className="mono text-muted text-xs uppercase tracking-widest">Certifications</h3>
            {portfolioData.certifications.map((cert, index) => (
              <div
                key={cert.title}
                className="flex flex-col gap-2 border-l border-line pl-6 py-2 opacity-100 translate-x-0"
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="mono text-muted text-xs block mb-1">{cert.date}</span>
                    <h4 className="font-sans font-medium text-lg">{cert.title}</h4>
                    <p className="text-muted text-sm mono">{cert.issuer}</p>
                  </div>
                </div>
                {cert.link && (
                  <div className="pt-2">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs mono px-3 py-1.5 bg-surface-2 hover:bg-accent hover:text-bg transition-colors rounded-md w-fit"
                    >
                      View credential →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="flex flex-col gap-6">
            <h3 className="mono text-muted text-xs uppercase tracking-widest">Achievements</h3>
            {portfolioData.achievements.map((ach, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 border-l border-line pl-6 py-2"
                style={{ transitionDelay: `${100 + index * 80}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <p className="font-sans font-medium text-base">{ach.label}</p>
                </div>
                {ach.link && (
                  <a
                    href={ach.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ach.label.split(' ')[0]} profile (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 text-xs mono px-3 py-1.5 bg-surface-2 hover:bg-accent hover:text-bg transition-colors rounded-md w-fit"
                  >
                    View {ach.label.toLowerCase().includes('leetcode') ? 'LeetCode' : 'HackerRank'} profile →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionDepth>
  );
}