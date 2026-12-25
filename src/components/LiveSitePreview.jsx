import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Loader2,
  Lock,
  Maximize2,
  Monitor,
  RotateCw,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;
const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 740;

export function getEmbedUrl(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith('streamlit.app') && !parsed.searchParams.has('embed')) {
      parsed.searchParams.set('embed', 'true');
      return parsed.toString();
    }
    return url;
  } catch {
    return url;
  }
}

function getDisplayHost(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function LiveSitePreview({ project, compact = false, onExpand }) {
  const containerRef = useRef(null);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [containerWidth, setContainerWidth] = useState(compact ? 320 : 520);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [slowLoadHint, setSlowLoadHint] = useState(false);

  const embedUrl = getEmbedUrl(project?.liveUrl);
  const hostLabel = getDisplayHost(project?.liveUrl);

  useEffect(() => {
    setIsLoading(true);
    setSlowLoadHint(false);
    const timer = setTimeout(() => setSlowLoadHint(true), 6500);
    return () => clearTimeout(timer);
  }, [embedUrl, reloadNonce]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setContainerWidth(el.clientWidth);
    };
    updateWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!project?.liveUrl) return null;

  const isDesktop = viewportMode === 'desktop';
  const targetWidth = isDesktop ? DESKTOP_WIDTH : MOBILE_WIDTH;
  const targetHeight = isDesktop ? DESKTOP_HEIGHT : MOBILE_HEIGHT;

  const desktopScale = Math.min(1, containerWidth / DESKTOP_WIDTH);
  const mobileMaxHeight = compact ? 240 : 340;
  const mobileScale = Math.min(mobileMaxHeight / MOBILE_HEIGHT, containerWidth / MOBILE_WIDTH);

  const scale = isDesktop ? desktopScale : mobileScale;
  const scaledHeight = Math.max(190, Math.round(targetHeight * scale));
  const scaledWidth = Math.round(targetWidth * scale);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-300/90 bg-slate-100/80 shadow-inner dark:border-white/10 dark:bg-[#06080E]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-[#0B0F1A]">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            LIVE
          </span>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            title={project.liveUrl}
            className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-[#06080E] dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
          >
            <Lock className="h-3 w-3 shrink-0 text-emerald-500" />
            <span className="truncate">{hostLabel}</span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {!compact && (
            <div
              role="group"
              aria-label="Preview viewport size"
              className="mr-1 inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-white/10 dark:bg-[#06080E]"
            >
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                title="Desktop viewport"
                aria-label="Desktop viewport"
                aria-pressed={isDesktop}
                className={`rounded-md p-1 transition-colors ${
                  isDesktop
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Monitor className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                title="Mobile viewport"
                aria-label="Mobile viewport"
                aria-pressed={!isDesktop}
                className={`rounded-md p-1 transition-colors ${
                  !isDesktop
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Smartphone className="h-3 w-3" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title="Reload live preview"
            aria-label="Reload live preview"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-[#06080E] dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
          >
            <RotateCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              title="Expand interactive preview"
              aria-label="Expand interactive preview"
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-[#06080E] dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
            >
              <Maximize2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative flex w-full items-center justify-center overflow-hidden bg-slate-200/70 dark:bg-[#040509]"
        style={{ height: `${scaledHeight}px` }}
      >
        <div
          className={`relative overflow-hidden bg-white ${
            !isDesktop ? 'rounded-xl border border-slate-300 shadow-lg dark:border-white/20' : ''
          }`}
          style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
        >
          <iframe
            key={`${embedUrl}-${reloadNonce}`}
            src={embedUrl}
            title={`${project.title} live preview`}
            loading="lazy"
            onLoad={() => setIsLoading(false)}
            referrerPolicy="no-referrer-when-downgrade"
            allow="clipboard-read; clipboard-write; geolocation"
            style={{
              width: `${targetWidth}px`,
              height: `${targetHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="border-0 bg-white"
          />
        </div>

        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100/90 px-4 text-center backdrop-blur-[2px] dark:bg-[#06080E]/90"
            >
              <Loader2 className="h-5 w-5 animate-spin text-cyan-500" />
              <p className="font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                Loading live deployment...
              </p>
              {slowLoadHint && (
                <p className="max-w-xs font-mono text-[10px] text-amber-700 dark:text-amber-300">
                  Connecting — free-tier instances may take a few seconds to wake up.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/90 px-3 py-1.5 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:bg-[#0B0F1A] dark:text-slate-400">
        <span className="flex items-center gap-1.5 truncate">
          <Globe className="h-3 w-3 shrink-0 text-cyan-500" />
          <span className="truncate">Interactive live site</span>
        </span>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-violet-600 hover:underline dark:text-cyan-400"
        >
          <span>Open</span>
          <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>
    </div>
  );
}

/**
 * Rich Studio Modal showing Live Preview, Architecture Flow, and Code Pattern for any selected project.
 */
export function ProjectInspectorModal({ project, initialTab = 'live', onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const tabs = useMemo(() => {
    if (!project) return [];
    const list = [];
    if (project.liveUrl) list.push({ id: 'live', label: 'Live Site Preview', isLive: true });
    list.push({ id: 'architecture', label: 'Architecture & Deliverables' });
    if (project.architecture?.codeSnippet) list.push({ id: 'code', label: 'Production Code' });
    return list;
  }, [project]);

  useEffect(() => {
    if (!project) return;
    setCopied(false);
    setIsLoading(true);
    if (initialTab === 'live' && project.liveUrl) {
      setActiveTab('live');
    } else if (initialTab === 'code' && project.architecture?.codeSnippet) {
      setActiveTab('code');
    } else {
      setActiveTab(project.liveUrl && initialTab === 'live' ? 'live' : 'architecture');
    }
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const embedUrl = getEmbedUrl(project?.liveUrl);
  const hostLabel = getDisplayHost(project?.liveUrl);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} project inspector`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0B0F1A]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-white/10 dark:bg-[#0F1422]">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-violet-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:bg-cyan-400/12 dark:text-cyan-300">
                    {project.clientContext}
                  </span>
                  {project.badge && (
                    <span className="rounded-md bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      {project.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-1 truncate font-display text-lg font-extrabold text-[#0D1117] dark:text-white">
                  {project.title}
                </h3>
              </div>

              {/* Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 dark:border-white/10 dark:bg-[#06080E]"
                >
                  {tabs.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          active
                            ? 'text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="modal-inspector-tab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500"
                          />
                        )}
                        {tab.isLive && (
                          <span
                            className={`relative z-10 h-1.5 w-1.5 rounded-full ${
                              active ? 'bg-emerald-300' : 'bg-emerald-500'
                            }`}
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-bold text-white hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Site</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Repo</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="rounded-xl border border-slate-300 bg-white p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'live' && project.liveUrl ? (
                <div className="relative flex h-full min-h-[480px] flex-col bg-white">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2 dark:border-white/10 dark:bg-[#080B14]">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.liveUrl}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsLoading(true);
                        setReloadNonce((n) => n + 1);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      <RotateCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
                      Reload
                    </button>
                  </div>
                  <div className="relative flex-1">
                    <iframe
                      key={`inspector-${embedUrl}-${reloadNonce}`}
                      src={embedUrl}
                      title={`${project.title} interactive preview`}
                      onLoad={() => setIsLoading(false)}
                      referrerPolicy="no-referrer-when-downgrade"
                      allow="clipboard-read; clipboard-write; geolocation"
                      className="h-full w-full border-0 bg-white"
                    />
                    {isLoading && (
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100/90 dark:bg-[#06080E]/90">
                        <Loader2 className="h-6 w-6 animate-spin text-cyan-500" />
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                          Connecting to {hostLabel}...
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : activeTab === 'code' && project.architecture?.codeSnippet ? (
                <div className="p-6">
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#05070D]">
                    <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                        <Terminal className="h-4 w-4 text-cyan-400" />
                        {project.architecture.codeSnippetTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(project.architecture.codeSnippet)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1 font-mono text-xs text-slate-300 hover:border-cyan-400 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy Code
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-auto p-5 font-mono text-xs leading-relaxed text-cyan-200 sm:text-sm">
                      <code>{project.architecture.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 p-6 sm:p-8">
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5"
                        >
                          <div className="font-display text-2xl font-extrabold text-violet-600 dark:text-cyan-300">
                            {m.value}
                          </div>
                          <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.architecture?.flow && (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-white/10 dark:bg-white/5">
                      <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <Layers className="h-4 w-4 text-cyan-500" />
                        <span>System Architecture Flow</span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {project.architecture.flow.map((step, i) => (
                          <div
                            key={step}
                            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-white/10 dark:bg-[#0B0F1A]"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-[11px] font-bold text-white">
                              {i + 1}
                            </span>
                            <span className="text-slate-800 dark:text-slate-200">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Code2 className="h-4 w-4 text-emerald-500" />
                      <span>Delivered Capabilities</span>
                    </div>
                    <ul className="space-y-2.5">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-5 dark:border-white/10">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
