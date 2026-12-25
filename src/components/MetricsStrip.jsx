import { motion } from 'motion/react';
import { FREELANCE_NUMBERS } from '../data/freelanceData';
import { AnimatedCounter, EASE_OUT_EXPO, SpotlightCard } from './MotionPrimitives';

const ACCENT_STYLES = {
  indigo: {
    text: 'from-indigo-600 to-violet-500 dark:from-indigo-300 dark:to-violet-400',
    glow: 'rgba(99, 102, 241, 0.18)',
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
  },
  violet: {
    text: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    glow: 'rgba(139, 92, 246, 0.18)',
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300',
  },
  cyan: {
    text: 'from-cyan-600 to-sky-500 dark:from-cyan-300 dark:to-sky-400',
    glow: 'rgba(6, 182, 212, 0.18)',
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300',
  },
  emerald: {
    text: 'from-emerald-600 to-teal-500 dark:from-emerald-300 dark:to-teal-400',
    glow: 'rgba(16, 185, 129, 0.18)',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
  },
  amber: {
    text: 'from-amber-600 to-orange-500 dark:from-amber-300 dark:to-orange-400',
    glow: 'rgba(245, 158, 11, 0.18)',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
  },
  rose: {
    text: 'from-rose-600 to-pink-500 dark:from-rose-300 dark:to-pink-400',
    glow: 'rgba(244, 63, 94, 0.18)',
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300',
  },
};

export function MetricsStrip() {
  return (
    <section
      aria-label="Freelance impact numbers"
      className="border-b border-slate-200/80 bg-white/60 dark:border-white/10 dark:bg-[#080A12]/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-cyan-400">
            By The Numbers · Proven Freelance Output
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            14 Library Management + 27 Scan-to-Auto-Print + AI Systems
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {FREELANCE_NUMBERS.map((item, idx) => {
            const style = ACCENT_STYLES[item.accent] || ACCENT_STYLES.cyan;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  spotlightColor={style.glow}
                  className="h-full rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-colors hover:border-violet-400/50 dark:border-white/10 dark:bg-[#0E131F] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] dark:hover:border-cyan-400/40"
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <div
                      className={`font-display bg-gradient-to-r ${style.text} bg-clip-text text-3xl font-extrabold tracking-tight text-transparent`}
                    >
                      <AnimatedCounter value={item.value} />
                    </div>
                    <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${style.badge}`}>
                      {item.unit}
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-bold text-[#0D1117] dark:text-white">
                    {item.label}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
