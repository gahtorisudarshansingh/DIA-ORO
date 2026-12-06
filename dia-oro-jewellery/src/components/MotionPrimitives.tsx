import React, { useEffect, useRef, useState } from 'react';
import { SparkleIcon } from './Icons';

/**
 * Reactive hook for prefers-reduced-motion media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * One-time IntersectionObserver reveal at 20% visibility.
 */
export function useInViewOnce<T extends HTMLElement>(
  disabled: boolean
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(disabled);

  useEffect(() => {
    if (disabled) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [disabled]);

  return [ref, visible];
}

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = '' }: RevealBlockProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [ref, visible] = useInViewOnce<HTMLDivElement>(prefersReduced);

  return (
    <div
      ref={ref}
      style={
        prefersReduced
          ? undefined
          : {
              transitionProperty: 'opacity, transform',
              transitionDuration: '650ms',
              transitionTimingFunction: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
              transitionDelay: `${Math.round(delay * 1000)}ms`,
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
            }
      }
      className={className}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: 'light' | 'dark';
  align?: 'start' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'start',
  className = '',
}: SectionHeadingProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [lineRef, lineVisible] = useInViewOnce<HTMLDivElement>(prefersReduced);
  const isDark = tone === 'dark';

  return (
    <div
      className={`${
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'
      } ${className}`}
    >
      <p
        className={`text-xs font-medium tracking-[0.24em] uppercase ${
          isDark ? 'text-brass-light' : 'text-walnut'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-normal leading-[1.14] tracking-[-0.01em] sm:text-4xl lg:text-[2.75rem] [text-wrap:balance] ${
          isDark ? 'text-ivory' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      <div
        ref={lineRef}
        className={`mt-5 overflow-hidden ${align === 'center' ? 'mx-auto w-24' : 'w-24'}`}
        aria-hidden="true"
      >
        <div
          style={
            prefersReduced
              ? undefined
              : {
                  transformOrigin: align === 'center' ? '50% 50%' : '0% 50%',
                  transition: 'transform 750ms cubic-bezier(0.2, 0.7, 0.2, 1)',
                  transform: lineVisible ? 'scaleX(1)' : 'scaleX(0)',
                }
          }
          className="brass-hairline w-full"
        />
      </div>

      {intro ? (
        <p
          className={`mt-6 text-base leading-relaxed ${
            isDark ? 'text-champagne/90' : 'text-ink/80'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

interface SparkleStarProps {
  className?: string;
  size?: number;
  duration?: string;
  delay?: string;
}

/**
 * Subtle 4-point ice-white diamond sparkle.
 * Hidden automatically when prefers-reduced-motion is enabled.
 */
export function SparkleStar({
  className = '',
  size = 12,
  duration = '4.2s',
  delay = '0s',
}: SparkleStarProps) {
  const prefersReduced = usePrefersReducedMotion();
  if (prefersReduced) return null;

  return (
    <span
      aria-hidden="true"
      style={
        {
          '--twinkle-duration': duration,
          '--twinkle-delay': delay,
        } as React.CSSProperties
      }
      className={`pointer-events-none select-none text-ice animate-twinkle ${className}`}
    >
      <SparkleIcon size={size} />
    </span>
  );
}
