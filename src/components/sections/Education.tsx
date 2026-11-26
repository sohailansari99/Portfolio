import { useState } from 'react';
import { SectionDepth } from '../ui/SectionDepth';

export function Education() {
  const [tab, setTab] = useState<'training' | 'education'>('education');

  const trainings = [
    {
      id: 'ai-bootcamp',
      title: 'AI-Driven MERN Stack Bootcamp with DevOps',
      institution: 'Lovely Professional University',
      period: 'Jun 2026 – Jul 2026',
      description: 'Built full-stack applications with MongoDB, Express.js, React.js and Node.js. Covered REST APIs, authentication, CRUD operations and database integration. Used Git/GitHub for version control and built foundational DevOps skills in Docker.',
    },
  ];

  const educations = [
    {
      id: 'b-tech',
      degree: 'B.Tech, Computer Science and Engineering',
      institution: 'Lovely Professional University',
      period: 'Aug 2024 – Present',
      grade: '7.73 CGPA',
    },
    {
      id: 'intermediate',
      degree: 'Intermediate (Class XII)',
      institution: 'Hare Ram Cum Inter College',
      period: '2021 – 2023',
      grade: '72%',
    },
  ];

  return (
    <SectionDepth index={6} className="py-24 border-b border-line scroll-mt-24" id="education">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto">
        <div className="flex mb-8 gap-4 border-b border-line pb-4">
          <button
            onClick={() => setTab('training')}
            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              tab === 'training'
                ? 'text-accent border-b-2 border-accent'
                : 'text-muted border-b-2 border-transparent hover:text-ink'
            }`}
          >
            Training
          </button>
          <button
            onClick={() => setTab('education')}
            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              tab === 'education'
                ? 'text-accent border-b-2 border-accent'
                : 'text-muted border-b-2 border-transparent hover:text-ink'
            }`}
          >
            Education
          </button>
        </div>

        <div className="flex mb-12 items-center gap-4">
          <span className="mono text-accent">06 /</span>
          <h2 className="display-lg font-display">
            {tab === 'training' ? 'Training & Bootcamps' : 'Academic Education'}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tab === 'training' && trainings.map((training) => (
            <div
              key={training.id}
              className="p-8 bg-surface border border-line rounded-xl flex flex-col justify-between opacity-100 translate-y-0 md:col-span-2"
            >
              <div>
                <span className="mono text-muted mb-4 block text-xs">{training.period}</span>
                <h3 className="display-md font-display font-medium mb-2">{training.title}</h3>
                <p className="text-accent font-sans text-sm mb-6">{training.institution}</p>
                <p className="text-muted text-base leading-relaxed">{training.description}</p>
              </div>
            </div>
          ))}

          {tab === 'education' && educations.map((edu) => (
            <div
              key={edu.id}
              className="p-8 bg-surface border border-line rounded-xl flex flex-col justify-between opacity-100 translate-y-0"
            >
              <div>
                <span className="mono text-muted mb-4 block text-xs">{edu.period}</span>
                <h3 className="display-md font-display font-medium mb-2">{edu.degree}</h3>
                <p className="text-muted font-sans text-sm mb-6">{edu.institution}</p>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between">
                <span className="mono text-xs text-muted">Grade / Score</span>
                <span className="mono text-sm font-bold text-accent">{edu.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionDepth>
  );
}