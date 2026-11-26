import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { TechStack } from '../components/sections/TechStack';
import { Projects } from '../components/sections/Projects';
import { DevOps } from '../components/sections/DevOps';
import { Experience } from '../components/sections/Experience';
import { Education } from '../components/sections/Education';
import { Certifications } from '../components/sections/Certifications';
import { Contact } from '../components/sections/Contact';
import { SectionDots } from '../components/ui/SectionDots';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';

export function Home() {
  return (
    <>
      <ErrorBoundary sectionName="Hero">
        <Hero />
      </ErrorBoundary>
      <ErrorBoundary sectionName="About">
        <About />
      </ErrorBoundary>
      <ErrorBoundary sectionName="TechStack">
        <TechStack />
      </ErrorBoundary>
      <ErrorBoundary sectionName="Projects">
        <Projects />
      </ErrorBoundary>
      <ErrorBoundary sectionName="DevOps">
        <DevOps />
      </ErrorBoundary>
      <ErrorBoundary sectionName="Experience">
        <Experience />
      </ErrorBoundary>
      <ErrorBoundary sectionName="Education">
        <Education />
      </ErrorBoundary>
      <ErrorBoundary sectionName="Certifications">
        <Certifications />
      </ErrorBoundary>
      <ErrorBoundary sectionName="Contact">
        <Contact />
      </ErrorBoundary>

      <SectionDots />

      {/* Next section arrows - one at bottom of each section */}
      <button className="absolute bottom-4 left-1/2 -translate-x-1/2 transform hover:rotate-12 transition-transform duration-300 text-muted hover:text-accent" onClick={() => window.scrollBy(0, window.innerHeight)} aria-label="Go to next section">
        →
      </button>
    </>
  );
}