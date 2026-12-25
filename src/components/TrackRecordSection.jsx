import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, CheckCircle2, Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import {
  PEDIGREE_HISTORY,
  TECH_STACK_MARQUEE_A,
  TECH_STACK_MARQUEE_B,
  TRUST_RECOGNITIONS,
} from '../data/freelanceData';
import { EASE_OUT_EXPO, Reveal, SectionHeader, SpotlightCard } from './MotionPrimitives';

function MarqueeRow({ items, reverse = false }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-[#0D111C] dark:text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-3 py-1"
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-2 font-mono text-xs font-semibold text-slate-700 shadow-xs dark:border-white/10 dark:bg-[#0D111C] dark:text-slate-200"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function TrackRecordSection() {
  const [activeId, setActiveId] = useState(PEDIGREE_HISTORY[0].id);
  const activeItem = PEDIGREE_HISTORY.find((e) => e.id === activeId) || PEDIGREE_HISTORY[0];

  return (
    <section
      id="track-record"
      className="border-t border-slate-200/80 bg-white/50 dark:border-white/10 dark:bg-[#080A12]/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          index="04"
          eyebrow="2+ Years Freelance & Industry Pedigree"
          icon={<ShieldCheck className="h-3.5 w-3.5" />}
          title="Proven Track Record"
          subtitle="Why founders trust me with production code: 2+ years of independent freelance shipping, backed by real engineering experience at Beans.ai & Tracxn."
        />

        {/* Interactive Pedigree Selector */}
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div
            role="tablist"
            aria-label="Select track record entry"
            className="flex flex-row gap-2.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {PEDIGREE_HISTORY.map((item) => {
              const active = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`relative flex shrink-0 flex-col items-start rounded-2xl border p-4 text-left transition-all lg:w-full ${
                    active
                      ? 'border-violet-500/40 bg-white shadow-md shadow-violet-500/5 dark:border-cyan-400/40 dark:bg-[#0D111C]'
                      : 'border-slate-200/80 bg-white/60 hover:border-violet-400/40 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/30'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pedigree-active-bar"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute bottom-2 left-2 right-2 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 lg:top-3 lg:bottom-3 lg:right-auto lg:left-0 lg:h-auto lg:w-[3px]"
                    />
                  )}
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      {item.badge}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{item.period}</span>
                  </div>
                  <div className="font-display mt-2 text-sm font-extrabold text-[#0D1117] dark:text-white">
                    {item.role}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.org}</div>
                </button>
              );
            })}
          </div>

          <SpotlightCard
            spotlightColor="rgba(139, 92, 246, 0.14)"
            className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0D111C]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-5 dark:border-white/10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500/12 px-2.5 py-1 font-mono text-xs font-bold text-violet-700 dark:bg-cyan-400/12 dark:text-cyan-300">
                      <Sparkles className="h-3 w-3" />
                      {activeItem.badge}
                    </span>
                    <h3 className="font-display mt-3 text-2xl font-extrabold text-[#0D1117] dark:text-white">
                      {activeItem.role}
                    </h3>
                    <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {activeItem.org} · {activeItem.period}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {activeItem.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50/90 px-3.5 py-3 dark:border-white/10 dark:bg-white/5"
                    >
                      <div className="font-display text-lg font-extrabold text-violet-600 dark:text-cyan-300">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeItem.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {activeItem.highlights.map((bullet, idx) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.05 }}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Tech Stack Dual Marquee */}
        <div className="mt-14">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <Cpu className="h-3.5 w-3.5 text-cyan-500" />
            <span>Production Tech Stack</span>
          </div>
          <div className="space-y-3">
            <MarqueeRow items={TECH_STACK_MARQUEE_A} />
            <MarqueeRow items={TECH_STACK_MARQUEE_B} reverse />
          </div>
        </div>

        {/* Trust & Recognition Strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_RECOGNITIONS.map((rec, idx) => (
            <Reveal key={rec.title} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-white/10 dark:bg-[#0D111C]">
                <div className="flex items-center gap-2 text-amber-500">
                  <Award className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                    {rec.issuer}
                  </span>
                </div>
                <h4 className="font-display mt-2 text-sm font-extrabold text-[#0D1117] dark:text-white">
                  {rec.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {rec.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
