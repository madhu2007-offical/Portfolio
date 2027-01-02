"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

function parseValue(raw: string): {
  target: number;
  decimals: number;
  padZero: number;
  suffix: string;
} {
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, padZero: 0, suffix: raw };
  }

  const numStr = match[1];
  const suffix = match[2] ?? "";
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const padZero = !numStr.includes(".") && numStr.startsWith("0") ? numStr.length : 0;

  return {
    target: parseFloat(numStr),
    decimals,
    padZero,
    suffix,
  };
}

function formatValue(
  current: number,
  decimals: number,
  padZero: number,
  suffix: string
): string {
  const formatted =
    decimals > 0
      ? current.toFixed(decimals)
      : padZero > 0
        ? String(Math.round(current)).padStart(padZero, "0")
        : String(Math.round(current));

  return `${formatted}${suffix}`;
}

export function AnimatedCounter({
  value,
  duration = 1200,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { target, decimals, padZero, suffix } = parseValue(value);

    let rafId = 0;

    const runAnimation = () => {
      if (startedRef.current) {
        return;
      }
      startedRef.current = true;

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(formatValue(target * eased, decimals, padZero, suffix));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      setDisplay(formatValue(0, decimals, padZero, suffix));
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
