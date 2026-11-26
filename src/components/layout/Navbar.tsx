import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { portfolioData } from '../../data/portfolio';
import { navItems as baseNavItems, scrollToSection } from '../../constants/section-ids';

interface NavLinkProps {
  label: string;
  href: string;
  onClick: () => void;
  mobile?: boolean;
}

function NavLink({ label, href, onClick, mobile }: NavLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick();
  };
  return (
    <a
      href={href}
      onClick={handleClick}
      className={mobile
        ? "text-3xl font-serif"
        : "text-sm font-sans text-ink hover:text-accent transition-colors"
      }
    >
      {label}
    </a>
  );
}

const navItems = baseNavItems;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((id: string) => {
    setIsOpen(false);
    scrollToSection(id);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-bg/80 backdrop-blur-md border-b border-line py-4' : 'bg-transparent py-6'
        }`}
      >
        <nav className="flex items-center justify-between px-[clamp(1.25rem,4vw,4rem)]">
          {/* Brand */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center text-[1.25rem] font-serif tracking-[-0.01em] hover:text-accent transition-colors">
            Sohail Ansari<span className="text-accent">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                label={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.href.replace('#', ''))}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2 hover:bg-surface rounded-full" aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <a
              href={portfolioData.resumeUrl}
              download
              className="hidden sm:inline-flex px-5 py-2 bg-ink text-bg text-sm font-sans rounded-full hover:bg-accent transition-colors"
            >
              Resume
            </a>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2" aria-label="Toggle menu">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/95 md:hidden flex flex-col justify-center items-center gap-8"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                label={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.href.replace('#', ''))}
                mobile
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
