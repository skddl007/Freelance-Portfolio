import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/freelanceData';
import {
  CyberAuroraBackdrop,
  EASE_OUT_EXPO,
  GradientBorderBadge,
  MagneticButton,
  SpotlightCard,
} from './MotionPrimitives';

const FREELANCE_DECK_SLIDES = [
  {
    metric: '2+ Yrs',
    label: 'Freelance Experience',
    context: 'Shipping production SaaS MVPs & AI pipelines',
    color: 'from-violet-500 to-cyan-400',
  },
  {
    metric: '27',
    label: 'Scan-to-Auto-Print Projects',
    context: 'QR payment SaaS + silent Windows print agents',
    color: 'from-emerald-400 to-cyan-400',
  },
  {
    metric: '14',
    label: 'Study Library Management Projects',
    context: 'Concurrency-safe seat booking + Razorpay SaaS',
    color: 'from-cyan-400 to-violet-500',
  },
  {
    metric: 'PKL',
    label: 'Used by Puneri Paltan Analysts',
    context: 'Delivered AI NL2SQL sports analytics platform',
    color: 'from-amber-400 to-rose-400',
  },
  {
    metric: '-37%',
    label: 'LLM Inference Cost Cut',
    context: '200K+ records automated · 30% lower API latency',
    color: 'from-violet-500 to-emerald-400',
  },
];

const HERO_CAPABILITIES = [
  '14 Library Mgmt Builds',
  '27 Auto-Print Setups',
  'PKL · Puneri Paltan AI',
  'LangGraph AI Agents',
  'FastAPI + PostgreSQL',
  'Next.js & React',
];

function MaskedLine({ children, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <span className="block">{children}</span>;

  return (
    <span className="block overflow-hidden pb-2">
      <motion.span
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ onOpenBookCall }) {
  const shouldReduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 160, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % FREELANCE_DECK_SLIDES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [shouldReduceMotion]);

  function handleDeckMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 4);
    rotateX.set(-py * 4);
  }

  function handleDeckLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const currentSlide = FREELANCE_DECK_SLIDES[slideIdx];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/10"
    >
      <CyberAuroraBackdrop />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pt-14 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-20">
        {/* Top Availability & 2+ Years Freelance Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <GradientBorderBadge>
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>
              <strong className="font-bold text-violet-600 dark:text-cyan-300">2+ Years</strong>{' '}
              Freelance Experience · 41+ SaaS Deployments Shipped
            </span>
          </GradientBorderBadge>
        </motion.div>

        {/* Client-Focused Editorial Headline */}
        <h1 className="font-display mt-8 max-w-5xl text-4xl font-extrabold tracking-tight text-[#0D1117] sm:text-6xl lg:text-[4.65rem] lg:leading-[1.05] dark:text-[#F4F5F8]">
          <MaskedLine delay={0.05}>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2">
              <span>I build</span>
              <span className="animate-gradient-text bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-cyan-300 dark:to-emerald-300">
                revenue-ready
              </span>
              <span className="relative inline-flex items-center">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  width={56}
                  height={56}
                  className="inline-block h-12 w-12 rounded-2xl border-2 border-cyan-400/60 object-cover shadow-xl shadow-cyan-500/20 sm:h-14 sm:w-14"
                />
                <span className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                  <Zap className="h-3 w-3" />
                </span>
              </span>
            </span>
          </MaskedLine>
          <MaskedLine delay={0.14}>
            <span className="font-serif-editorial font-normal italic text-violet-600 dark:text-cyan-300">
              SaaS &amp; AI systems
            </span>{' '}
            that scale.
          </MaskedLine>
        </h1>

        {/* Clear Freelance Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
        >
          Hi, I&apos;m <strong className="font-bold text-[#0D1117] dark:text-white">{PROFILE.name}</strong> — a{' '}
          <strong className="font-semibold text-violet-700 dark:text-cyan-300">
            Freelance Full-Stack &amp; AI Systems Engineer
          </strong>{' '}
          with <strong className="font-semibold text-[#0D1117] dark:text-white">2+ years</strong> of delivery across{' '}
          <strong className="font-semibold text-[#0D1117] dark:text-white">14 Study Library Management</strong> &amp;{' '}
          <strong className="font-semibold text-[#0D1117] dark:text-white">27 Scan-to-Auto-Print</strong> projects.
        </motion.p>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton>
            <button
              type="button"
              onClick={() => onOpenBookCall?.('daily-task-audit')}
              className="group inline-flex h-12 items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-7 text-sm font-bold text-white shadow-xl shadow-violet-600/25 transition-all hover:brightness-110"
            >
              <Calendar className="h-4 w-4" />
              <span>Book a 15-Min AI Call</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </MagneticButton>

          <a
            href="#work"
            className="group inline-flex h-12 items-center gap-2 rounded-2xl border border-slate-300/90 bg-white/90 px-6 text-sm font-bold text-[#0D1117] shadow-sm transition-all hover:border-violet-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/60 dark:hover:bg-white/10"
          >
            <span>View All Projects</span>
            <ArrowDownRight className="h-4 w-4 text-cyan-500 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <div className="flex items-center gap-1 rounded-2xl border border-slate-300/80 bg-white/80 px-2 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-600 dark:text-slate-300 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-600 dark:text-slate-300 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-8 items-center gap-1.5 rounded-xl px-2.5 font-mono text-xs text-slate-600 transition-colors hover:bg-violet-500/10 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy Email</span>
                  <Copy className="h-3 w-3 opacity-60" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Interactive 3D Tilt Freelance Command Deck */}
        <div
          onPointerMove={handleDeckMove}
          onPointerLeave={handleDeckLeave}
          style={{ perspective: 1200 }}
          className="mt-12 w-full max-w-5xl text-left"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, rotateX: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={
              shouldReduceMotion
                ? undefined
                : { rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }
            }
            transition={{ duration: 0.65, delay: 0.38, ease: EASE_OUT_EXPO }}
          >
            <SpotlightCard
              spotlightColor="rgba(34, 211, 238, 0.16)"
              className="rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-2xl shadow-violet-950/10 backdrop-blur-xl sm:p-7 dark:border-white/12 dark:bg-[#0B0E17]/85 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              <div className="grid items-center gap-6 md:grid-cols-[1.05fr_1.05fr_0.95fr]">
                {/* Module 1: Rotating Kinetic Freelance Numbers */}
                <div className="flex flex-col justify-between md:border-r md:border-slate-200 md:pr-6 dark:md:border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      <Sparkles className="h-3 w-3 text-cyan-500" />
                      Verified Delivery
                    </span>
                    <div className="flex gap-1.5">
                      {FREELANCE_DECK_SLIDES.map((s, i) => (
                        <button
                          key={s.metric + s.label}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Show ${s.label}`}
                          className={`h-1.5 rounded-full transition-all ${
                            i === slideIdx
                              ? 'w-6 bg-gradient-to-r from-violet-500 to-cyan-400'
                              : 'w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 min-h-[78px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      >
                        <div
                          className={`font-display bg-gradient-to-r ${currentSlide.color} bg-clip-text text-4xl font-extrabold tracking-tight text-transparent`}
                        >
                          {currentSlide.metric}
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-[#0D1117] dark:text-white">
                          {currentSlide.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {currentSlide.context}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Module 2: Freelance Capabilities */}
                <div className="md:border-r md:border-slate-200 md:pr-6 dark:md:border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      Core Proven Delivery
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="h-3 w-3" /> Production Ready
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {HERO_CAPABILITIES.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Module 3: Flagship Live SaaS */}
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Flagship Live Platforms
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      {
                        name: 'Study Library Mgmt',
                        url: 'https://library-connekto-frontend-cs84.vercel.app/',
                        tag: '14 Projects',
                      },
                      {
                        name: 'Scan-to-Auto-Print',
                        url: 'https://scantoautoprint.shop',
                        tag: '27 Projects',
                      },
                      {
                        name: 'KabaddiGuru · PKL',
                        url: 'https://kabaddiguru-frontend.vercel.app',
                        tag: 'Puneri Paltan',
                      },
                    ].map((site) => (
                      <a
                        key={site.name}
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 transition-all hover:border-cyan-400 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/50 dark:hover:bg-white/10"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                          <span className="font-mono text-xs font-semibold text-[#0D1117] dark:text-white">
                            {site.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-violet-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:bg-cyan-400/12 dark:text-cyan-300">
                            {site.tag}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
