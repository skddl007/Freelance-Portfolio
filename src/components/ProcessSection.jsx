import { motion } from 'motion/react';
import { Compass } from 'lucide-react';
import { DELIVERY_PROCESS } from '../data/freelanceData';
import { EASE_OUT_EXPO, SectionHeader, SpotlightCard } from './MotionPrimitives';

export function ProcessSection() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="03"
        eyebrow="Transparent Collaboration"
        icon={<Compass className="h-3.5 w-3.5" />}
        title="How We Ship Together"
        subtitle="A predictable 4-step freelance workflow designed for founders and teams — with live staging links, async clarity, and zero surprises."
      />

      <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Desktop animated connector line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[2px] bg-gradient-to-r from-violet-500/30 via-cyan-400/40 to-emerald-400/30 lg:block"
        />

        {DELIVERY_PROCESS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -4 }}
          >
            <SpotlightCard
              spotlightColor="rgba(6, 182, 212, 0.14)"
              className="relative h-full rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0D111C]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 font-mono text-sm font-extrabold text-white shadow-md shadow-violet-600/20">
                  {item.step}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                  {item.duration}
                </span>
              </div>

              <h3 className="font-display mt-5 text-lg font-extrabold text-[#0D1117] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
