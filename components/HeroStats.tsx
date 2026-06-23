"use client";

import { motion } from "framer-motion";
import CountUp from "./CountUp";

const EASE = [0.16, 1, 0.3, 1] as const;

const stats = [
  {
    value: 15,
    suffix: "+",
    label: "Years of product development & industry practice",
  },
  {
    value: 400,
    suffix: "+",
    label: "Major enterprise clients across SOEs & multinationals",
  },
  {
    value: 50,
    suffix: "+",
    label: "Potential global sites across 10+ countries",
  },
  {
    value: 8,
    suffix: "+",
    label: "National standard contributions",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
      className="relative z-10 mt-16 border-t border-border pt-10"
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 + index * 0.08, ease: EASE }}
            className="border-border sm:border-r sm:last:border-r-0 sm:pr-8 sm:last:pr-0"
          >
            <p className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none tracking-[-0.04em] text-ink">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 max-w-[22ch] text-sm leading-snug text-text-muted">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
