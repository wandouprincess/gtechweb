"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export default function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.5,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.55 });
  const prefersReducedMotion = useReducedMotion();
  const finalText = `${prefix}${decimals > 0 ? value.toFixed(decimals) : value}${suffix}`;
  const [display, setDisplay] = useState(
    prefersReducedMotion ? finalText : `${prefix}${(0).toFixed(decimals)}${suffix}`,
  );

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplay(finalText);
      return;
    }

    const start = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (value * eased).toFixed(decimals);
      setDisplay(`${prefix}${current}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(finalText);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, value, prefix, suffix, decimals, duration, finalText, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function MetricValue({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  const [, prefix, num, suffix] = match;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;

  return (
    <CountUp
      value={parseFloat(num)}
      prefix={prefix}
      suffix={suffix}
      decimals={decimals}
      className={className}
    />
  );
}
