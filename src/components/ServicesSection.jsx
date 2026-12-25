import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  MessageSquareText,
  PhoneCall,
  QrCode,
  Rocket,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { BUSINESS_SOLUTIONS, SERVICES } from '../data/freelanceData';
import { EASE_OUT_EXPO, SectionHeader, SpotlightCard } from './MotionPrimitives';

const SOLUTION_THEME = {
  emerald: {
    icon: <MessageSquareText className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />,
    glow: 'rgba(16, 185, 129, 0.16)',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
    ring: 'border-emerald-500/25 bg-emerald-500/10',
  },
  cyan: {
    icon: <PhoneCall className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />,
    glow: 'rgba(6, 182, 212, 0.16)',
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300',
    ring: 'border-cyan-500/25 bg-cyan-500/10',
  },
  amber: {
    icon: <QrCode className="h-5 w-5 text-amber-500 dark:text-amber-400" />,
    glow: 'rgba(245, 158, 11, 0.16)',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
    ring: 'border-amber-500/25 bg-amber-500/10',
  },
  violet: {
    icon: <Sparkles className="h-5 w-5 text-violet-500 dark:text-violet-400" />,
    glow: 'rgba(139, 92, 246, 0.16)',
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300',
    ring: 'border-violet-500/25 bg-violet-500/10',
  },
};

const SERVICE_THEME = {
  indigo: {
    icon: <Rocket className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />,
    glow: 'rgba(99, 102, 241, 0.16)',
    ring: 'border-indigo-500/25 bg-indigo-500/10',
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300',
    check: 'text-indigo-500 dark:text-indigo-400',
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

export function ServicesSection({ onSelectService, onOpenBookCall }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="01"
        eyebrow="AI Automation & Engineering Services"
        icon={<Layers className="h-3.5 w-3.5" />}
        title="Make Your Work Much More Efficient"
        subtitle="Stop losing leads, missing clinic calls, or repeating manual tasks every day — book a free 15-minute call and get the exact AI tools or custom agents built for your business."
      />

      {/* High-Impact 15-Min Free AI Call Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="mb-10"
      >
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.18)"
          className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-violet-600/10 via-cyan-500/10 to-emerald-500/10 p-6 shadow-lg sm:p-8 dark:border-cyan-400/25 dark:from-violet-600/15 dark:via-cyan-500/10 dark:to-emerald-500/10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <Clock className="h-3.5 w-3.5" />
                <span>Free 15-Minute AI Efficiency Call</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0D1117] sm:text-3xl dark:text-white">
                Doing the same task every day?{' '}
                <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-emerald-300">
                  Book a 15-min call.
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Tell me what slows your team down — we&apos;ll recommend the{' '}
                <strong className="text-[#0D1117] dark:text-white">best existing AI tool</strong> for it, or
                deploy a <strong className="text-[#0D1117] dark:text-white">custom AI agent built by us</strong>{' '}
                so your work runs automatically.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBookCall?.('daily-task-audit')}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-violet-600/25 transition-all hover:brightness-110"
            >
              <Calendar className="h-4 w-4" />
              <span>Book a 15-Min Call</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Ready-to-Deploy Business & AI Solutions Grid */}
      <div className="mb-14">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-300">
            Ready-to-Deploy AI Agents &amp; Business Systems
          </span>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Built for Clinics, Restaurants, Founders &amp; Service Businesses
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {BUSINESS_SOLUTIONS.map((sol, idx) => {
            const theme = SOLUTION_THEME[sol.accent] || SOLUTION_THEME.cyan;
            return (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  spotlightColor={theme.glow}
                  className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors hover:border-violet-400/50 dark:border-white/10 dark:bg-[#0D111C] dark:hover:border-cyan-400/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${theme.ring}`}>
                      {theme.icon}
                    </span>
                    <span className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${theme.badge}`}>
                      {sol.badge}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-extrabold text-[#0D1117] dark:text-white">
                    {sol.title}
                  </h3>

                  <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:bg-white/5 dark:text-slate-200">
                    {sol.painPoint}
                  </p>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {sol.solution}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sol.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
                    <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      {sol.impact}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBookCall?.(sol.topicId)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book 15-Min Call</span>
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Core Engineering Services */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Custom Product Engineering Retainers &amp; Sprints
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const theme = SERVICE_THEME[service.accent] || SERVICE_THEME.indigo;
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
      </div>
    </section>
  );
}
