import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Calendar,
  Check,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { CALL_TOPICS, PROFILE } from '../data/freelanceData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const DAY_OPTIONS = ['Today', 'Tomorrow', 'This Week'];
const SLOT_OPTIONS = ['11:00 AM IST', '3:00 PM IST', '6:30 PM IST', '8:30 PM IST'];

export function BookCallModal({ open, initialTopicId, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedTopicId, setSelectedTopicId] = useState(
    initialTopicId || CALL_TOPICS[0].id,
  );
  const [selectedDay, setSelectedDay] = useState(DAY_OPTIONS[1]);
  const [selectedSlot, setSelectedSlot] = useState(SLOT_OPTIONS[2]);
  const [name, setName] = useState('');
  const [dailyTask, setDailyTask] = useState('');

  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopicId(initialTopicId);
    }
  }, [initialTopicId, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeTopic =
    CALL_TOPICS.find((t) => t.id === selectedTopicId) || CALL_TOPICS[0];

  const bookingMessage = [
    `Hi Sandeep, I'd like to book a 15-min AI & Automation Call.`,
    `• Topic: ${activeTopic.label}`,
    `• Preferred Time: ${selectedDay} at ${selectedSlot}`,
    name ? `• Name / Business: ${name}` : null,
    dailyTask ? `• Workflow / Requirement: ${dailyTask}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(bookingMessage)}`;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Book 15-Min Call: ${activeTopic.label} (${selectedDay}, ${selectedSlot})`,
  )}&body=${encodeURIComponent(bookingMessage)}`;

  return (
    <AnimatePresence>
      {open && (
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
            aria-label="Book a 15-minute AI and automation call"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-300 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0B0F1A]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-violet-600/10 via-cyan-500/10 to-emerald-500/10 px-6 py-5 dark:border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Free 15-Min AI &amp; Efficiency Audit Call</span>
                </div>
                <h2 className="font-display mt-3 text-xl font-extrabold text-[#0D1117] sm:text-2xl dark:text-white">
                  Doing the same task every day? Let&apos;s automate it.
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  In 15 minutes, I&apos;ll tell you which AI tool fits best — or provide a custom AI
                  agent (WhatsApp auto-reply, Doctor call assistant, QR ordering, or SaaS) to make your
                  work faster.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="shrink-0 rounded-xl border border-slate-300 bg-white p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {/* Step 1: Choose Focus */}
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  1. What do you want to solve on this 15-min call?
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {CALL_TOPICS.map((topic) => {
                    const active = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`flex items-start gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-cyan-500 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 shadow-sm'
                            : 'border-slate-200 bg-slate-50/70 hover:border-violet-400/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? 'border-cyan-500 bg-cyan-500 text-white'
                              : 'border-slate-300 dark:border-white/25'
                          }`}
                        >
                          {active && <Check className="h-2.5 w-2.5" />}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#0D1117] dark:text-white">
                            {topic.label}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                            {topic.summary}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Day & Time Slot */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
                    <span>2. Preferred Day</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {DAY_OPTIONS.map((day) => {
                      const active = day === selectedDay;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-emerald-500" />
                    <span>3. Time Slot</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SLOT_OPTIONS.map((slot) => {
                      const active = slot === selectedSlot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                            active
                              ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Optional Details */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="call-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Your Name / Business
                  </label>
                  <input
                    id="call-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Dr. Sharma / Apex Clinic"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#0D1117] placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="call-task"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Daily Task or Goal (Optional)
                  </label>
                  <input
                    id="call-task"
                    type="text"
                    value={dailyTask}
                    onChange={(e) => setDailyTask(e.target.value)}
                    placeholder="e.g., Missed calls after 8 PM / QR menu"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#0D1117] placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              {/* Instant Booking Actions */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-white/10 dark:bg-white/5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-violet-700 dark:text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Confirm Your 15-Min Slot Instantly
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {PROFILE.phone}
                  </span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book on WhatsApp</span>
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-3 text-xs font-bold text-white shadow-md shadow-violet-600/20 transition-all hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send Calendar Invite</span>
                  </a>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#0D1117] transition-colors hover:border-cyan-400 dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                  >
                    <Phone className="h-4 w-4 text-cyan-500" />
                    <span>Call Directly</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
