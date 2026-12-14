'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayIndex?: number;
  as?: 'div' | 'section' | 'header';
}

export function Reveal({
  children,
  className = '',
  delayIndex = 0,
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Elements already at or above the fold remain immediately visible
    if (rect.top <= window.innerHeight * 1.05) {
      setVisible(true);
      return;
    }

    // Only elements strictly below the fold receive the restrained entrance rise
    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px 80px 0px' }
    );

    observer.observe(el);

    const onScrollCheck = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 1.08) {
        setVisible(true);
        observer.disconnect();
        window.removeEventListener('scroll', onScrollCheck);
      }
    };
    window.addEventListener('scroll', onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, []);

  const style =
    delayIndex > 0
      ? ({ '--stagger-index': delayIndex } as CSSProperties)
      : undefined;

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={`reveal-block${className ? ` ${className}` : ''}`}
      data-visible={visible ? 'true' : 'false'}
      style={style}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
