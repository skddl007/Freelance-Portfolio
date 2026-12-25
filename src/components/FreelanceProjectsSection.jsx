import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ADDITIONAL_PROJECTS, ALL_PROJECTS, FLAGSHIP_PROJECTS } from '../data/freelanceData';
import { LiveSitePreview, ProjectInspectorModal } from './LiveSitePreview';
import { EASE_OUT_EXPO, SectionHeader, SpotlightCard } from './MotionPrimitives';

const CATEGORIES = ['All', 'SaaS & Payments', 'AI & Vision Agents', 'Full-Stack & ML'];

const FLAGSHIP_ACCENT = {
  cyan: {
    gradient: 'from-cyan-500 via-sky-500 to-violet-500',
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
    glow: 'rgba(6, 182, 212, 0.16)',
    dot: 'bg-cyan-400',
  },
  emerald: {
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    glow: 'rgba(16, 185, 129, 0.16)',
    dot: 'bg-emerald-400',
  },
};

export function FreelanceProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inspectorState, setInspectorState] = useState({ project: null, tab: 'live' });
  const [previewExpandedIds, setPreviewExpandedIds] = useState({
    libraryconnekto: true,
    scantoautoprint: true,
  });

  const filteredAll = useMemo(() => {
    if (selectedCategory === 'All') return null; // Show curated Flagship + Grid layout
    return ALL_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const toggleInlinePreview = (id) => {
    setPreviewExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openInspector = (project, tab = 'live') => {
    setInspectorState({ project, tab });
  };

  return (
    <section
      id="work"
      className="border-y border-slate-200/80 bg-white/55 dark:border-white/10 dark:bg-[#080A12]/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          index="02"
          eyebrow="Shipped Client & SaaS Portfolio"
          icon={<Briefcase className="h-3.5 w-3.5" />}
          title="Projects Displayed Clearly · Proven at Scale"
          subtitle="Featuring 14 Study Library Management deployments, 27 Scan-to-Auto-Print shop setups, and a PKL analytics system used by Puneri Paltan data analysts — alongside Voice AI, OCR, and SaaS builds."
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'border border-slate-300/80 bg-white text-slate-600 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="freelance-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Flagship Deployments (Shown on "All" or filtered match) */}
        {selectedCategory === 'All' && (
          <div className="mb-14">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Flagship Multi-Deployment SaaS Systems (41 Total Projects)</span>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Interactive live deployments embedded below
              </span>
            </div>

            <div className="grid gap-7 lg:grid-cols-2">
              {FLAGSHIP_PROJECTS.map((project, idx) => {
                const theme = FLAGSHIP_ACCENT[project.accent] || FLAGSHIP_ACCENT.cyan;
                const showPreview = Boolean(previewExpandedIds[project.id]);
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.48, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  >
                    <SpotlightCard
                      spotlightColor={theme.glow}
                      className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-violet-950/5 sm:p-7 dark:border-white/12 dark:bg-[#0D111C] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                    >
                      {/* Top Giant Milestone Callout */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.gradient} font-display text-2xl font-extrabold text-white shadow-lg`}
                          >
                            {project.flagshipCount}
                          </div>
                          <div>
                            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Proven Track Record
                            </div>
                            <div className="font-display text-sm font-extrabold text-[#0D1117] sm:text-base dark:text-white">
                              {project.flagshipLabel}
                            </div>
                          </div>
                        </div>

                        {project.badge && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold ${theme.badge}`}
                          >
                            <Award className="h-3 w-3" />
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <div className="mt-5">
                        <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0D1117] dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-violet-600 dark:text-cyan-400">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description}
                        </p>
                      </div>

                      {/* 3 Key Numbers */}
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-white/10 dark:bg-white/5"
                          >
                            <div className="font-display text-lg font-extrabold text-[#0D1117] dark:text-cyan-300">
                              {m.value}
                            </div>
                            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Live Site Preview (Toggleable, open by default so projects shine immediately) */}
                      {showPreview && project.liveUrl && (
                        <div className="mt-4">
                          <LiveSitePreview
                            project={project}
                            compact
                            onExpand={() => openInspector(project, 'live')}
                          />
                        </div>
                      )}

                      {/* Highlights */}
                      <ul className="mt-4 space-y-2">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Stack Pills */}
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-600/20 transition-all hover:brightness-110"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Visit Live Site</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => openInspector(project, 'architecture')}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:border-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50"
                        >
                          <Code2 className="h-3.5 w-3.5 text-cyan-500" />
                          <span>Architecture &amp; Code</span>
                        </button>
                        {project.liveUrl && (
                          <button
                            type="button"
                            onClick={() => toggleInlinePreview(project.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] font-semibold text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
                          </button>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D1117] hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        )}
                      </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* All / Additional Projects Grid — Clear, Scannable Multi-Column Cards */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              <Layers className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
              <span>
                {selectedCategory === 'All'
                  ? 'Additional AI, Voice & Full-Stack Builds'
                  : `${selectedCategory} Projects (${filteredAll.length})`}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Click any card&apos;s Preview or Architecture button to inspect live
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(filteredAll || ADDITIONAL_PROJECTS).map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: (idx % 3) * 0.06, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(139, 92, 246, 0.15)"
                  className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-colors hover:border-violet-400/50 dark:border-white/10 dark:bg-[#0D111C] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] dark:hover:border-cyan-400/40"
                >
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-violet-500/12 px-2.5 py-1 font-mono text-[10px] font-bold text-violet-700 dark:bg-cyan-400/12 dark:text-cyan-300">
                      {project.clientContext}
                    </span>
                    {project.liveUrl ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        LIVE
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Flagship count pill when viewing filtered category */}
                  {project.flagshipCount && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <span>{project.flagshipCount} Projects Delivered</span>
                    </div>
                  )}

                  {/* Title & Summary */}
                  <div className="mt-4">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0D1117] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-violet-600 dark:text-cyan-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  {project.metrics && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-slate-200 bg-slate-50/90 px-2 py-2 text-center dark:border-white/10 dark:bg-white/5"
                        >
                          <div className="font-display text-xs font-extrabold text-[#0D1117] dark:text-cyan-300">
                            {m.value}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[9px] text-slate-500 dark:text-slate-400">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-1 flex-wrap content-start gap-1.5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 pt-1">
                    {project.liveUrl && (
                      <button
                        type="button"
                        onClick={() => openInspector(project, 'live')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Live Preview</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openInspector(project, 'architecture')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0D1117] transition-colors hover:border-cyan-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50"
                    >
                      <Code2 className="h-3.5 w-3.5 text-cyan-500" />
                      <span>Details</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectInspectorModal
        project={inspectorState.project}
        initialTab={inspectorState.tab}
        onClose={() => setInspectorState({ project: null, tab: 'live' })}
      />
    </section>
  );
}
