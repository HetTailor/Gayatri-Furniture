import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12 as const,
};

interface RevealBaseProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  id?: string;
}

export function RevealHeading({
  as = 'h2',
  children,
  className = '',
  delay = 0.08,
  duration = 0.65,
  immediate = false,
  id,
}: RevealBaseProps & { as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' }) {
  const Tag = motion[as];
  const initial = { opacity: 0, y: 18 };
  const target = { opacity: 1, y: 0 };

  return (
    <Tag
      id={id}
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealSubheading({
  as = 'p',
  children,
  className = '',
  delay = 0.16,
  duration = 0.58,
  immediate = false,
}: RevealBaseProps & { as?: 'p' | 'h3' | 'h4' | 'span' | 'div' }) {
  const Tag = motion[as];
  const initial = { opacity: 0, y: 10 };
  const target = { opacity: 1, y: 0 };

  return (
    <Tag
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealParagraph({
  children,
  className = '',
  delay = 0.22,
  duration = 0.6,
  immediate = false,
}: RevealBaseProps) {
  const initial = { opacity: 0, y: 14 };
  const target = { opacity: 1, y: 0 };

  return (
    <motion.p
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function RevealLabel({
  as = 'span',
  children,
  className = '',
  delay = 0,
  duration = 0.48,
  immediate = false,
}: RevealBaseProps & { as?: 'span' | 'div' }) {
  const Tag = motion[as];
  const initial = { opacity: 0, y: 8 };
  const target = { opacity: 1, y: 0 };

  return (
    <Tag
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealHighlight({
  as = 'span',
  children,
  className = '',
  delay = 0.18,
  duration = 0.6,
  immediate = false,
}: RevealBaseProps & { as?: 'span' | 'div' | 'p' }) {
  const Tag = motion[as];
  const initial = { opacity: 0, y: 6 };
  const target = { opacity: 1, y: 0 };

  return (
    <Tag
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealBreadcrumb({
  children,
  className = '',
  delay = 0.3,
  duration = 0.5,
  immediate = true,
}: RevealBaseProps) {
  const initial = { opacity: 0, y: 8 };
  const target = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealImage({
  children,
  className = '',
  delay = 0.14,
  duration = 0.72,
  immediate = false,
  onClick,
}: RevealBaseProps & { onClick?: () => void }) {
  const initial = { opacity: 0, scale: 0.96 };
  const target = { opacity: 1, scale: 1 };

  return (
    <motion.div
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export function RevealIcon({
  children,
  className = '',
  delay = 0.12,
  duration = 0.45,
  immediate = false,
}: RevealBaseProps) {
  const initial = { opacity: 0, scale: 0.82, y: 5 };
  const target = { opacity: 1, scale: 1, y: 0 };

  return (
    <motion.span
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </motion.span>
  );
}

export function RevealCard({
  children,
  className = '',
  delay = 0,
  duration = 0.62,
  immediate = false,
}: RevealBaseProps) {
  const initial = { opacity: 0, y: 22 };
  const target = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  as = 'div',
  children,
  className = '',
  delay = 0.16,
  duration = 0.55,
  y = 12,
  immediate = false,
}: RevealBaseProps & { as?: 'div' | 'li' | 'span'; y?: number }) {
  const Tag = motion[as];
  const initial = { opacity: 0, y };
  const target = { opacity: 1, y: 0 };

  return (
    <Tag
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function RevealRule({
  className = '',
  delay = 0.18,
  duration = 0.65,
  immediate = false,
  origin = 'center',
}: {
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  origin?: 'left' | 'center';
}) {
  const initial = { opacity: 0, scaleX: 0 };
  const target = { opacity: 1, scaleX: 1 };

  return (
    <motion.div
      aria-hidden="true"
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: VIEWPORT_ONCE })}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={`${origin === 'left' ? 'origin-left' : 'origin-center'} ${className}`}
    />
  );
}

/**
 * Smooth scroll-triggered count-up for numeric metrics (e.g., "630K+", "240K+", "960%", "1993").
 * Plays once when entering viewport and respects prefers-reduced-motion.
 */
export function CountUpMetric({
  value,
  startFrom = 0,
  duration = 1450,
  className = '',
  suffixClassName = '',
}: {
  value: string;
  startFrom?: number;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : value;
  const isNumeric = Boolean(match);

  const [displayValue, setDisplayValue] = useState<number>(startFrom);

  useEffect(() => {
    if (!isNumeric || !isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = startFrom + (target - startFrom) * eased;
      setDisplayValue(Math.round(current));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, isNumeric, target, startFrom, duration]);

  if (!isNumeric) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
      {prefix && <span>{prefix}</span>}
      <span>{displayValue}</span>
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}
