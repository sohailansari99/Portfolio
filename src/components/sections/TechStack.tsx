import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiC, SiCplusplus, SiJavascript, SiHtml5, SiTailwindcss,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiSocketdotio,
  SiMongodb, SiMongoose, SiPostgresql, SiMysql, SiDocker,
  SiGit, SiGithub, SiRender, SiPostman, SiHackerrank, SiLeetcode,
} from 'react-icons/si';
import { FaJava, FaCss3Alt, FaKey, FaCloud, FaCode } from 'react-icons/fa';
import { Database, Network, Lock, Mail, Clock, Binary, Boxes, RefreshCw, Layers } from 'lucide-react';
import { AnimatedCount } from '../ui/AnimatedCount';
import { SectionDepth } from '../ui/SectionDepth';
import { HoverSpotlight } from '../ui/HoverSpotlight';
import { portfolioData } from '../../data/portfolio';

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface SkillDef {
  name: string;
  icon: React.ReactNode;
  brand?: string;
  project: string;
  badge?: string;
}

const skillData: Record<string, SkillDef[]> = {
  Languages: [
    { name: 'C',          icon: <SiC size={28} />,       brand: '#00599C', project: 'Coursework' },
    { name: 'C++',        icon: <SiCplusplus size={28} />,brand: '#00599C', project: 'LeetCode' },
    { name: 'Java',       icon: <FaJava size={28} />,     brand: '#007396', project: 'HackerRank' },
    { name: 'JavaScript', icon: <SiJavascript size={28} />,brand: '#F7DF1E', project: 'E-commerce Platform' },
    { name: 'SQL',        icon: <Database size={26} />,   project: 'Coursework' },
  ],
  Frontend: [
    { name: 'React.js',   icon: <SiReact size={28} />,    brand: '#61DAFB', project: 'E-commerce Platform' },
    { name: 'Next.js',    icon: <SiNextdotjs size={28} />,project: 'Learning' },
    { name: 'HTML5',      icon: <SiHtml5 size={28} />,    brand: '#E44D26', project: 'Coursework' },
    { name: 'CSS3',       icon: <FaCss3Alt size={28} />,  brand: '#1572B6', project: 'Coursework' },
    { name: 'Tailwind CSS',icon: <SiTailwindcss size={28} />, brand: '#06B6D4', project: 'Both Projects' },
  ],
  Backend: [
    { name: 'Node.js',    icon: <SiNodedotjs size={28} />,brand: '#339933', project: 'E-commerce Platform' },
    { name: 'Express',    icon: <SiExpress size={28} />,  brand: undefined, project: 'E-commerce Platform' },
    { name: 'REST APIs',  icon: <Network size={26} />,    project: 'E-commerce Platform' },
    { name: 'JWT',        icon: <FaKey size={26} />,      project: 'E-commerce Platform' },
    { name: 'bcrypt',     icon: <Lock size={26} />,       project: 'E-commerce Platform' },
    { name: 'Socket.io',  icon: <SiSocketdotio size={28} />,brand: '#010101', project: 'AI Productivity Platform' },
    { name: 'Nodemailer', icon: <Mail size={26} />,       project: 'AI Productivity Platform' },
    { name: 'Cron Jobs',  icon: <Clock size={26} />,      project: 'AI Productivity Platform' },
  ],
  Databases: [
    { name: 'MongoDB',    icon: <SiMongodb size={28} />,  brand: '#00ED64', project: 'Both Projects' },
    { name: 'Mongoose',   icon: <SiMongoose size={28} />, brand: '#880000', project: 'Both Projects' },
    { name: 'PostgreSQL', icon: <SiPostgresql size={28} />,brand: '#336791', project: 'Coursework' },
    { name: 'MySQL',      icon: <SiMysql size={28} />,    brand: '#4479A1', project: 'Coursework' },
  ],
  DevOps: [
    { name: 'Docker',     icon: <SiDocker size={28} />,   brand: '#2496ED', project: 'LPU Bootcamp', badge: 'Basic' },
    { name: 'Git',        icon: <SiGit size={28} />,      brand: '#F05032', project: 'All Projects' },
    { name: 'GitHub',     icon: <SiGithub size={28} />,   project: 'All Projects' },
    { name: 'Render',     icon: <SiRender size={28} />,   project: 'Deployment' },
    { name: 'OCI',        icon: <FaCloud size={28} />,    brand: '#F5503E', project: 'Certified' },
  ],
  Tools: [
    { name: 'Postman',    icon: <SiPostman size={28} />,  brand: '#FF6C37', project: 'API Testing' },
    { name: 'VS Code',    icon: <FaCode size={28} />,     brand: '#007ACC', project: 'Daily Use' },
  ],
  Core: [
    { name: 'DSA',        icon: <Binary size={26} />,     project: 'LeetCode' },
    { name: 'OOP',        icon: <Boxes size={26} />,      project: 'Coursework' },
    { name: 'CRUD',       icon: <RefreshCw size={26} />,  project: 'Coursework' },
    { name: 'Full Stack', icon: <Layers size={26} />,     project: 'Both Projects' },
  ],
};

const categories = [
  { key: 'all', label: 'All', index: null as number | null },
  { key: 'Languages', label: 'Languages', index: 1 },
  { key: 'Frontend', label: 'Frontend', index: 2 },
  { key: 'Backend', label: 'Backend', index: 3 },
  { key: 'Databases', label: 'Databases', index: 4 },
  { key: 'DevOps', label: 'DevOps & Cloud', index: 5 },
  { key: 'Tools', label: 'Tools', index: 6 },
  { key: 'Core', label: 'Core Concepts', index: 7 },
];

/* ─── Skill Tile ─── */
function SkillTile({ skill }: { skill: SkillDef }) {
  return (
    <HoverSpotlight
      className="rounded-xl border border-line bg-bg cursor-default"
    >
      <div className="relative group p-4">
        {/* Icon */}
        <div className="relative z-10 mb-2.5">
          <span
            className={`inline-block transition-colors duration-200 ${!skill.brand ? 'text-muted' : ''}`}
            style={{ color: skill.brand, fontSize: 28 }}
          >
            {skill.icon}
          </span>
        </div>

        {/* Name + context */}
        <div className="relative z-10">
          <p className="font-sans text-sm font-medium text-ink truncate">{skill.name}</p>
          <p className="mono text-[10px] text-muted mt-0.5 truncate">{skill.project}</p>
        </div>

        {/* Badge (e.g., "Basic" for Docker) */}
        {skill.badge && (
          <span className="absolute top-2 right-2 mono text-[9px] bg-surface border border-line px-1.5 py-0.5 rounded text-muted z-10">
            {skill.badge}
          </span>
        )}
      </div>
    </HoverSpotlight>
  );
}

/* ─── Main Component ─── */
export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCat, setActiveCat] = useState('all');
  const catBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const skills = activeCat === 'all'
    ? Object.values(skillData).flat()
    : skillData[activeCat as keyof typeof skillData] ?? [];

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    const len = catBtnRefs.current.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      catBtnRefs.current[(i + 1) % len]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      catBtnRefs.current[(i - 1 + len) % len]?.focus();
    }
  };

  return (
    <SectionDepth index={2} id="skills" className="py-24 md:py-32 border-b border-line relative overflow-hidden scroll-mt-24">
      {/* Ghost number */}
      <div className="absolute top-32 -left-20 select-none pointer-events-none hidden lg:block">
        <span className="ghost-number">03</span>
      </div>

      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto relative">

        {/* Section header */}
        <div className={`flex items-center gap-4 mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <span className="mono text-accent">03 /</span>
          <h2 className="display-lg font-display">Technical Skills</h2>
        </div>

        {/* Top marquee strip */}
        <div className="mb-16 overflow-hidden">
          {!reduced && (
            <>
              <div className="animate-marquee flex gap-10 py-4">
                {[...skills.slice(0, 18), ...skills.slice(0, 18)].map((s, i) => (
                  <div key={`m1-${i}`} className="flex items-center gap-3 min-w-max px-5">
                    <span className="text-xl opacity-60 group-hover:opacity-100 transition-opacity">{s.icon}</span>
                    <span className="mono text-xs text-muted uppercase tracking-wider">{s.name}</span>
                  </div>
                ))}
              </div>
              <div className="animate-marquee-reverse flex gap-10 py-4 mt-2">
                {[...skills.slice(0, 18).reverse(), ...skills.slice(0, 18).reverse()].map((s, i) => (
                  <div key={`m2-${i}`} className="flex items-center gap-3 min-w-max px-5">
                    <span className="text-xl opacity-60 group-hover:opacity-100 transition-opacity">{s.icon}</span>
                    <span className="mono text-xs text-muted uppercase tracking-wider">{s.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Problem-solving strip */}
        <div className={`flex flex-wrap items-center gap-8 mb-16 p-6 bg-surface rounded-lg border border-line transition-all duration-700 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <a
            href={portfolioData.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile (opens in a new tab)"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <SiLeetcode size={26} className="text-accent" />
            <div>
              <div className="font-display text-3xl md:text-4xl font-semibold">
                <AnimatedCount target={170} suffix="+" />
              </div>
              <div className="mono text-xs text-muted uppercase tracking-wider">LeetCode Solved</div>
            </div>
          </a>
          <div className="w-[1px] h-12 bg-line shrink-0" />
          <a
            href={portfolioData.socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="HackerRank profile (opens in a new tab)"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <SiHackerrank size={26} className="text-accent" />
            <div>
              <div className="font-display text-3xl md:text-4xl font-semibold">3-Star</div>
              <div className="mono text-xs text-muted uppercase tracking-wider">HackerRank</div>
            </div>
          </a>
          <div className="w-[1px] h-12 bg-line shrink-0" />
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {['Problem Solving', 'C++', 'Java'].map(tag => (
              <div key={tag} className="flex items-center gap-2 mono text-xs">
                <span className="text-support">✓</span> {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Explorer: Category selector + Stage */}
        <div className="grid lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] gap-12 items-start">

          {/* A) Category selector */}
          <div className={`sticky top-24 transition-all duration-700 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
            <span className="mono text-muted text-[10px] uppercase tracking-widest block mb-6">Categories</span>
            <div className="flex lg:flex-col gap-1" role="listbox" aria-label="Skill categories">
              {categories.map((cat, i) => {
                const isActive = activeCat === cat.key;
                const count = cat.key === 'all' ? skills.length : (skillData[cat.key as keyof typeof skillData]?.length ?? 0);
                return (
                  <button
                    key={cat.key}
                    ref={el => { catBtnRefs.current[i] = el; }}
                    onClick={() => setActiveCat(cat.key)}
                    onKeyDown={e => handleKeyDown(e, i)}
                    tabIndex={0}
                    role="option"
                    aria-selected={isActive}
                    className={`flex lg:flex-row flex-col items-center lg:items-stretch gap-3 px-4 py-3 rounded-lg text-left w-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-surface border-l-[3px] border-accent'
                        : 'border-l-[3px] border-transparent hover:bg-surface/50'
                    }`}
                    style={{
                      transform: isActive ? 'translateX(12px)' : 'translateX(0)',
                      transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.2s, border-color 0.2s',
                    }}
                  >
                    {cat.index !== null && (
                      <span className={`mono text-[10px] w-6 shrink-0 ${isActive ? 'text-accent' : 'text-muted'}`}>
                        0{cat.index}
                      </span>
                    )}
                    <span className={`font-serif text-base leading-none flex-1 ${isActive ? 'text-ink' : 'text-muted'} transition-colors`}>
                      {cat.label}
                    </span>
                    <span className={`ml-auto mono text-[10px] shrink-0 ${isActive ? 'text-accent' : 'text-muted'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* B) Stage — bento grid */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {skills.map((skill) => (
                    <SkillTile key={skill.name} skill={skill} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionDepth>
  );
}
