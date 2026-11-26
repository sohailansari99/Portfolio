import { useRef, useEffect, useState } from 'react';
import { Copy, Check, Send, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { portfolioData } from '../../data/portfolio';
import { SectionDepth } from '../ui/SectionDepth';

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <SectionDepth index={8} id="contact" className="py-24 scroll-mt-24">
      <div className="px-[clamp(1.25rem,5vw,6rem)] max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className={`flex items-center gap-4 mb-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
          <span className="mono text-accent">08 /</span>
          <h2 className="display-lg font-display">Contact</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="display-xl font-display mb-8">
                Let's talk about your next build.
              </h3>
              <p className="text-lg text-muted mb-12 leading-relaxed">
                I'm currently looking for full-stack, MERN, or DevOps roles and internships. Feel free to reach out via email or connect on LinkedIn.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-surface border border-line rounded-lg text-accent">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="mono text-[10px] text-muted uppercase tracking-wider block mb-1">Email</span>
                  <div className="flex items-center gap-3">
                    <span className="font-sans font-medium">{portfolioData.email}</span>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 hover:bg-surface rounded-md transition-colors text-muted hover:text-ink"
                      aria-label="Copy email"
                    >
                      {copied ? <Check size={14} className="text-support" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              {copied && (
                <div className="p-2 bg-support/10 border border-support/20 rounded-md text-support mono text-xs inline-block w-fit">
                  Copied to clipboard!
                </div>
              )}

              <div className="flex items-center gap-6 pt-6 border-t border-line flex-wrap">
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a
                  href={portfolioData.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                  aria-label="LeetCode profile (opens in a new tab)"
                >
                  <SiLeetcode size={16} /> LeetCode
                </a>
                <a
                  href={portfolioData.socials.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mono text-muted hover:text-ink transition-colors text-sm"
                  aria-label="HackerRank profile (opens in a new tab)"
                >
                  <SiHackerrank size={16} /> HackerRank
                </a>
                <div className="flex items-center gap-2 mono text-muted text-sm">
                  <MapPin size={16} /> {portfolioData.location}
                </div>
              </div>
            </div>
          </div>

          <div className={`md:col-span-6 bg-surface p-8 border border-line rounded-xl transition-all duration-700 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'}`}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="mono block mb-2 text-[10px] uppercase tracking-widest text-muted">Your Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 bg-bg border border-line rounded-lg focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200"
                  placeholder="Sohail Ansari"
                />
              </div>

              <div>
                <label className="mono block mb-2 text-[10px] uppercase tracking-widest text-muted">Your Email</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 bg-bg border border-line rounded-lg focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200"
                  placeholder="sohail@example.com"
                />
              </div>

              <div>
                <label className="mono block mb-2 text-[10px] uppercase tracking-widest text-muted">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 bg-bg border border-line rounded-lg focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-200 resize-none"
                  placeholder="Hello, I'd like to discuss an opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-ink text-bg font-sans font-medium rounded-lg hover:bg-accent transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <span>Sending...</span>
                ) : status === 'success' ? (
                  <span>Message Sent Successfully</span>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </SectionDepth>
  );
}
