import { motion } from 'motion/react';
import { ArrowUpRight, Bot, CheckCircle2, Layers, Rocket, Wrench } from 'lucide-react';
import { SERVICES } from '../data/freelanceData';
import { EASE_OUT_EXPO, SectionHeader, SpotlightCard } from './MotionPrimitives';

const SERVICE_THEME = {
  violet: {
    icon: <Rocket className="h-5 w-5 text-violet-500 dark:text-violet-400" />,
    glow: 'rgba(139, 92, 246, 0.16)',
    ring: 'border-violet-500/25 bg-violet-500/10',
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300',
    check: 'text-violet-500 dark:text-violet-400',
  },
  cyan: {
    icon: <Bot className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />,
    glow: 'rgba(6, 182, 212, 0.16)',
    ring: 'border-cyan-500/25 bg-cyan-500/10',
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300',
    check: 'text-cyan-500 dark:text-cyan-400',
  },
  emerald: {
    icon: <Wrench className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />,
    glow: 'rgba(16, 185, 129, 0.16)',
    ring: 'border-emerald-500/25 bg-emerald-500/10',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
    check: 'text-emerald-500 dark:text-emerald-400',
  },
};

export function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="01"
        eyebrow="What I Build For Clients"
        icon={<Layers className="h-3.5 w-3.5" />}
        title="Freelance Services &amp; Capabilities"
        subtitle="Backed by 2+ years of freelance delivery and production engineering — focused on fast turnaround, clean code ownership, and measurable ROI."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {SERVICES.map((service, idx) => {
          const theme = SERVICE_THEME[service.accent] || SERVICE_THEME.violet;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <SpotlightCard
                spotlightColor={theme.glow}
                className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors hover:border-violet-400/50 sm:p-7 dark:border-white/10 dark:bg-[#0D111C] dark:hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${theme.ring}`}>
                    {theme.icon}
                  </span>
                  <span className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${theme.badge}`}>
                    {service.turnaround}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="font-mono text-[11px] font-semibold text-slate-400">
                    SERVICE {service.number}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-extrabold tracking-tight text-[#0D1117] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.tagline}
                  </p>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${theme.check}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl bg-slate-50 px-3 py-2.5 text-[11px] text-slate-600 dark:bg-white/5 dark:text-slate-300">
                  <span className="font-mono font-semibold text-slate-800 dark:text-white">Best for: </span>
                  {service.idealFor}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectService?.(service.title)}
                  className="mt-6 inline-flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#0D1117] transition-all hover:border-violet-500 hover:bg-violet-600 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400 dark:hover:bg-cyan-500 dark:hover:text-slate-950"
                >
                  <span>Discuss This Build</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
