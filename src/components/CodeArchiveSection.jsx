import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Github, RotateCcw, Search, X } from 'lucide-react';
import { GITHUB_REPOS, PROFILE } from '../data/freelanceData';
import { EASE_OUT_EXPO, SectionHeader } from './MotionPrimitives';

const REPO_CATEGORIES = ['All', 'Full-Stack', 'AI / ML'];

const LANG_COLORS = {
  Python: 'bg-violet-500',
  TypeScript: 'bg-cyan-400',
  JavaScript: 'bg-amber-400',
  'Jupyter Notebook': 'bg-orange-500',
  HTML: 'bg-rose-500',
};

export function CodeArchiveSection() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [hoveredRepo, setHoveredRepo] = useState(null);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GITHUB_REPOS.filter((repo) => {
      const matchesCat = category === 'All' || repo.category === category;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="repos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        index="05"
        eyebrow="Open-Source Proof"
        icon={<FolderGit2 className="h-3.5 w-3.5" />}
        title="Code &amp; Repository Archive"
        subtitle={
          <>
            Inspect real production code across{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-violet-600 underline decoration-violet-500/40 underline-offset-4 dark:text-cyan-400"
            >
              31+ public GitHub repositories
            </a>{' '}
            before we start working together.
          </>
        }
        action={
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0D1117] transition-colors hover:border-violet-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50"
          >
            <Github className="h-4 w-4" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
          </a>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter repositories by category" className="flex flex-wrap gap-1.5">
          {REPO_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-slate-300/80 bg-white text-slate-600 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="archive-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <label htmlFor="repo-search" className="sr-only">
            Filter repositories
          </label>
          <input
            id="repo-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repo or stack..."
            className="w-full rounded-xl border border-slate-300/80 bg-white py-2 pr-9 pl-9 text-sm text-[#0D1117] placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear repository search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {filteredRepos.length > 0 ? (
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 dark:border-white/10 dark:bg-[#0B0E17]/85">
          <div className="hidden grid-cols-[1.35fr_2fr_0.8fr_0.55fr_0.75fr] gap-4 border-b border-slate-200 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 md:grid dark:border-white/10 dark:text-slate-400">
            <span>Repository</span>
            <span>Summary</span>
            <span>Language</span>
            <span>Updated</span>
            <span className="text-right">Links</span>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredRepos.map((repo) => {
              const isHovered = hoveredRepo === repo.name;
              return (
                <motion.div
                  layout
                  key={repo.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  onMouseEnter={() => setHoveredRepo(repo.name)}
                  onMouseLeave={() => setHoveredRepo(null)}
                  className="relative grid grid-cols-1 items-center gap-2 border-b border-slate-200/80 px-5 py-4 last:border-b-0 md:grid-cols-[1.35fr_2fr_0.8fr_0.55fr_0.75fr] md:gap-4 dark:border-white/10"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="archive-row-hover"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-500/[0.06] to-cyan-500/[0.06]"
                    />
                  )}

                  <div className="relative z-10 min-w-0">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate font-mono text-sm font-semibold text-[#0D1117] hover:text-violet-600 dark:text-white dark:hover:text-cyan-300"
                    >
                      {repo.name}
                    </a>
                    <span className="font-mono text-[11px] text-slate-500">{repo.category}</span>
                  </div>

                  <p className="relative z-10 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {repo.description}
                  </p>

                  <div className="relative z-10 flex items-center gap-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${LANG_COLORS[repo.language] ?? 'bg-slate-400'}`}
                    />
                    <span className="truncate">{repo.language}</span>
                  </div>

                  <div className="relative z-10 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {repo.updated}
                  </div>

                  <div className="relative z-10 flex items-center gap-3 md:justify-end">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-violet-600 hover:underline dark:text-cyan-400"
                    >
                      Code <Github className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/60 p-10 text-center dark:border-white/15 dark:bg-white/5">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No repositories match <span className="font-mono font-semibold">&ldquo;{query}&rdquo;</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0D1117] dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </section>
  );
}
