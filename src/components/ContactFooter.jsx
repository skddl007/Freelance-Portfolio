import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/freelanceData';
import { SpotlightCard } from './MotionPrimitives';

const PROJECT_SCOPES = [
  '15-Min AI Efficiency Audit',
  'WhatsApp & Lead Auto-Reply Agent',
  'Doctor Off-Duty AI Call Assistant',
  'Restaurant QR Menu & Ordering',
  'Full-Stack SaaS / MVP',
];

const TIMELINES = ['ASAP (1–2 Weeks)', '2–4 Weeks', '1–2 Months', 'Ongoing Retainer'];

export function ContactFooter({ preselectedService, onOpenBookCall }) {
  const [selectedScope, setSelectedScope] = useState(PROJECT_SCOPES[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[1]);
  const [projectNote, setProjectNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedScope(preselectedService);
    }
  }, [preselectedService]);

  const subject = `Freelance Inquiry: ${selectedScope} (${selectedTimeline})`;
  const body = `Hi Sandeep,\n\nI'd like to discuss a freelance project.\n\n• Scope: ${selectedScope}\n• Target Timeline: ${selectedTimeline}\n• Details: ${projectNote || '[Briefly describe your product or goal]'}\n\nBest,`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    `Hi Sandeep, I'm reaching out about a freelance project (${selectedScope}, timeline: ${selectedTimeline}). ${projectNote}`,
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 bg-[#F8F7F3] dark:border-white/10 dark:bg-[#05060B]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.16)"
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xl shadow-violet-950/10 sm:p-10 dark:border-white/12 dark:bg-[#0D111C] dark:shadow-black/60"
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Book a Discovery Call or Project Sprint</span>
              </div>

              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0D1117] sm:text-4xl dark:text-white">
                Ready to ship your next{' '}
                <span className="font-serif-editorial bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-500 bg-clip-text font-normal italic text-transparent dark:from-violet-400 dark:via-cyan-300 dark:to-emerald-300">
                  product
                </span>
                ?
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                With <strong className="text-[#0D1117] dark:text-white">2+ years of freelance experience</strong> and{' '}
                <strong className="text-[#0D1117] dark:text-white">41+ client deployments</strong> (14 Study Library
                Management + 27 Scan-to-Auto-Print setups), I ship revenue-ready SaaS MVPs &amp; AI systems fast.
              </p>

              {/* Interactive Scope Selector */}
              <div className="mt-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  1. What are we building?
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROJECT_SCOPES.map((scope) => {
                    const active = scope === selectedScope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setSelectedScope(scope)}
                        className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                          active
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-600/20'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-cyan-400/50'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline Selector */}
              <div className="mt-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  2. Target Timeline
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIMELINES.map((tl) => {
                    const active = tl === selectedTimeline;
                    return (
                      <button
                        key={tl}
                        type="button"
                        onClick={() => setSelectedTimeline(tl)}
                        className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                          active
                            ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                        }`}
                      >
                        {tl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Brief Note */}
              <div className="mt-5">
                <label
                  htmlFor="project-note"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  3. Quick Note (Optional)
                </label>
                <input
                  id="project-note"
                  type="text"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                  placeholder="e.g., Need a FastAPI + React SaaS MVP with Stripe/Razorpay..."
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0D1117] placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            {/* Right: Instant Launch Card */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-violet-700 dark:text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Direct Freelance Channels
                </span>
                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  Replies &lt; 12h
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenBookCall?.('daily-task-audit')}
                className="inline-flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all hover:brightness-110"
              >
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Book 15-Min Call Slot</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0D1117] transition-colors hover:border-cyan-400 dark:border-white/15 dark:bg-[#0B0E17] dark:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-violet-500 dark:text-cyan-400" />
                  <span>Send Project Email</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-3 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-500"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-400 dark:border-white/10 dark:bg-[#0B0E17] dark:text-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-400 dark:border-white/10 dark:bg-[#0B0E17] dark:text-slate-200"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Call Direct</span>
                </a>
              </div>

              <div className="mt-1 border-t border-slate-200 pt-3 text-center font-mono text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                <div>{PROFILE.email} · {PROFILE.phone}</div>
                <div className="mt-0.5 text-[10px]">{PROFILE.timezone}</div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-white/10 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}) · Freelance Full-Stack &amp; AI Systems Engineer
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-violet-600 dark:hover:text-cyan-300"
            >
              <FileText className="h-3.5 w-3.5" /> Resume PDF
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-violet-600 dark:hover:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-violet-600 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-violet-600 dark:hover:text-cyan-300"
            >
              <Code2 className="h-3.5 w-3.5" /> LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
