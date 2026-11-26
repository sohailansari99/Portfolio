export const sectionIds = {
  home: 'home',
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  devops: 'devops',
  experience: 'experience',
  contact: 'contact',
} as const

export type SectionId = keyof typeof sectionIds

export const navItems = [
  { label: 'Home', href: `#${sectionIds.home}` },
  { label: 'About', href: `#${sectionIds.about}` },
  { label: 'Skills', href: `#${sectionIds.skills}` },
  { label: 'Projects', href: `#${sectionIds.projects}` },
  { label: 'DevOps', href: `#${sectionIds.devops}` },
  { label: 'Experience', href: `#${sectionIds.experience}` },
  { label: 'Contact', href: `#${sectionIds.contact}` },
] as const

/** Scroll into view via Lenis if available, otherwise native smooth scroll. */
export function scrollToSection(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;
  const win = window as unknown as { lenis?: { scrollTo: (target: string, options: { offset: number }) => void } };
  if (win.lenis) {
    win.lenis.scrollTo(`#${id}`, { offset: -80 });
  } else {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
