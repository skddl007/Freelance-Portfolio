import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, Copy, ExternalLink, FileText, Github, Linkedin, Search, X } from 'lucide-react';
import { PROFILE } from '../data/freelanceData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export function CommandPalette({ open, onClose, onOpenBookCall }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = [
    {
      label: 'Book a 15-Min Free AI Call',
      hint: 'Audit repetitive tasks, AI tools & custom agents',
      icon: <Calendar className="h-4 w-4 text-emerald-500" />,
      run: () => {
        onClose();
        onOpenBookCall?.('daily-task-audit');
      },
    },
    {
      label: 'Freelance Services & Deliverables',
      hint: 'SaaS MVPs, AI Agents & Scaling',
      icon: <ArrowRight className="h-4 w-4 text-violet-500 dark:text-cyan-400" />,
      run: () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Explore Shipped Case Studies',
      hint: 'Live Previews & Outcomes',
      icon: <ArrowRight className="h-4 w-4 text-violet-500 dark:text-cyan-400" />,
      run: () => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'How We Work (4-Step Process)',
      hint: 'Discovery to Production Launch',
      icon: <ArrowRight className="h-4 w-4 text-violet-500 dark:text-cyan-400" />,
      run: () => {
        document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Track Record & Pedigree',
      hint: '2+ Years Freelance · Beans.ai & Tracxn',
      icon: <ArrowRight className="h-4 w-4 text-violet-500 dark:text-cyan-400" />,
      run: () => {
        document.getElementById('track-record')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Start a Freelance Project',
      hint: PROFILE.email,
      icon: <ArrowRight className="h-4 w-4 text-emerald-500" />,
      run: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      label: 'Open GitHub Profile',
      hint: 'github.com/skddl007',
      icon: <Github className="h-4 w-4 text-slate-400" />,
      run: () => {
        window.open(PROFILE.githubUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'Open LinkedIn Profile',
      hint: 'linkedin.com/in/sandeep-kumar-ddl',
      icon: <Linkedin className="h-4 w-4 text-slate-400" />,
      run: () => {
        window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'View Resume PDF',
      hint: 'Sandeep_Kumar_Resume.pdf',
      icon: <FileText className="h-4 w-4 text-amber-500" />,
      run: () => {
        window.open(PROFILE.resumeUrl, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      label: 'Copy Email Address',
      hint: PROFILE.email,
      icon: <Copy className="h-4 w-4 text-slate-400" />,
      run: async () => {
        await navigator.clipboard.writeText(PROFILE.email);
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 p-4 pt-24 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0B0F1A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-white/10">
              <Search className="h-4 w-4 text-cyan-500" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search commands"
                placeholder="Jump to services, case studies, or contact..."
                className="w-full bg-transparent text-sm text-[#0D1117] placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                    idx === activeIndex
                      ? 'bg-gradient-to-r from-violet-500/12 to-cyan-500/12'
                      : 'hover:bg-violet-500/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <div>
                      <div className="text-sm font-semibold text-[#0D1117] dark:text-white">
                        {item.label}
                      </div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.hint}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
