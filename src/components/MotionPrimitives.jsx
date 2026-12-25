import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
    />
  );
}

export function MagneticButton({ children, className = '', strength = 0.24 }) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  function handleMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(34, 211, 238, 0.16)',
}) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-350);
  const mouseY = useMotionValue(-350);

  function handlePointerMove(e) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handlePointerLeave() {
    mouseX.set(-350);
    mouseY.set(-350);
  }

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function GradientBorderBadge({ children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-lg shadow-violet-500/10 ${className}`}>
      {!shouldReduceMotion ? (
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[-170%] bg-[conic-gradient(from_90deg_at_50%_50%,#8b5cf6_0%,#06b6d4_35%,#10b981_65%,transparent_80%,#8b5cf6_100%)] opacity-90"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-cyan-400/50"
        />
      )}
      <div className="relative inline-flex items-center gap-2.5 rounded-full bg-[#F8F7F3] px-4 py-1.5 font-mono text-xs font-medium text-[#0D1117] dark:bg-[#080A12] dark:text-[#F4F5F8]">
        {children}
      </div>
    </div>
  );
}

/**
 * Animated number counter triggered when scrolled into view.
 */
export function AnimatedCounter({ value }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(
    shouldReduceMotion || target === null ? value : `0${suffix}`,
  );

  useEffect(() => {
    if (shouldReduceMotion || target === null || !isInView) {
      if (shouldReduceMotion || target === null) setDisplay(value);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.25,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(`${Math.round(latest)}${suffix}`),
    });
    return () => controls.stop();
  }, [isInView, value, target, suffix, shouldReduceMotion]);

  return <span ref={ref}>{display}</span>;
}

export function CyberAuroraBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  const particles = [
    { top: '14%', left: '12%', delay: 0.2, duration: 4.8 },
    { top: '24%', left: '78%', delay: 1.4, duration: 5.2 },
    { top: '10%', left: '52%', delay: 2.6, duration: 4.5 },
    { top: '38%', left: '86%', delay: 1.9, duration: 5.8 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dot-matrix absolute inset-0 opacity-75" />
      <div className="aurora-mesh absolute -inset-12 opacity-95" />

      {/* Floating Glowing Orbs */}
      <div className="animate-float-orb absolute -top-24 left-[12%] h-72 w-72 rounded-full bg-violet-600/20 blur-[95px]" />
      <div
        className="animate-float-orb absolute top-12 right-[10%] h-80 w-80 rounded-full bg-cyan-500/20 blur-[105px]"
        style={{ animationDelay: '3s' }}
      />
      <div
        className="animate-float-orb absolute bottom-0 left-[42%] h-64 w-64 rounded-full bg-emerald-500/15 blur-[95px]"
        style={{ animationDelay: '5s' }}
      />

      {/* Orbital Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
          className="h-[520px] w-[520px] rounded-full border border-violet-500/15 sm:h-[700px] sm:w-[700px]"
        >
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 76, repeat: Infinity, ease: 'linear' }}
          className="h-[780px] w-[780px] rounded-full border border-cyan-500/12 sm:h-[980px] sm:w-[980px]"
        >
          <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.9)]" />
        </motion.div>
      </div>

      {/* Shooting Data Streaks */}
      {!shouldReduceMotion &&
        particles.map((m, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 0.9, 0], x: [-20, 190], y: [-20, 190] }}
            transition={{
              duration: m.duration,
              delay: m.delay,
              repeat: Infinity,
              repeatDelay: 3.2,
              ease: 'easeOut',
            }}
            style={{ top: m.top, left: m.left }}
            className="absolute h-[1.5px] w-24 rotate-45 bg-gradient-to-r from-transparent via-cyan-400 to-violet-400"
          />
        ))}

      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#F8F7F3] to-transparent dark:from-[#05060B]" />
    </div>
  );
}

export function SectionHeader({ index, eyebrow, icon, title, subtitle, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/8 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700 dark:border-cyan-400/20 dark:bg-cyan-400/8 dark:text-cyan-300">
          <span className="text-emerald-600 dark:text-emerald-400">{index}</span>
          <span className="opacity-40">/</span>
          {icon}
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0D1117] sm:text-4xl dark:text-[#F4F5F8]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
