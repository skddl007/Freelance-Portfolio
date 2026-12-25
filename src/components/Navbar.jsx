import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Command, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/freelanceData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Case Studies', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Track Record', href: '#track-record' },
  { label: 'Repos', href: '#repos' },
];

export function Navbar({ dark, onToggleTheme, onOpenPalette, onOpenBookCall }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F7F3]/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#05060B]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-cyan-500 to-emerald-500 p-[1.5px] shadow-md shadow-violet-500/20 transition-transform duration-200 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-[#080A12]">
              <Sparkles className="h-4 w-4 text-violet-600 dark:text-cyan-400" />
            </span>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-extrabold tracking-tight text-[#0D1117] dark:text-[#F4F5F8]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
              2+ Yrs Freelance · Available
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-xl border border-slate-300/80 bg-white/90 px-2.5 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-violet-400 hover:text-slate-950 sm:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
            <span>Menu</span>
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white/90 text-slate-600 transition-colors hover:border-violet-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400/50"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-violet-600" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenBookCall?.('daily-task-audit')}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 text-xs font-bold text-white shadow-lg shadow-violet-600/20 transition-all hover:brightness-110 sm:px-4 sm:text-sm"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book 15-Min Call</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/80 bg-white text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-slate-200 bg-[#F8F7F3] px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#05060B]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-violet-500/10 dark:text-slate-200 dark:hover:bg-cyan-400/10"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
