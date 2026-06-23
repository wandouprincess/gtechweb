"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import DashboardMockup from "./DashboardMockup";
import HeroStats from "./HeroStats";

const EASE = [0.16, 1, 0.3, 1] as const;

const headlineLines = [
  { text: "The Future of", gradient: false },
  { text: "Process Safety is", gradient: false },
  {
    text: "Connected, Cloud-Based, and AI-Powered.",
    gradient: true,
  },
];

function HeroLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className="hero-line block">
      <motion.span
        initial={{ y: "112%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-32">
      <div className="gradient-orb orb-violet top-0 right-[-12vw] h-[46vw] w-[46vw] opacity-55 animate-pulse-glow" />
      <div className="gradient-orb orb-cyan bottom-[-8vw] left-[-8vw] h-[30vw] w-[30vw] opacity-40 animate-pulse-glow" />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
              className="section-eyebrow mb-8 inline-flex items-center gap-2"
            >
              <span className="dot">✦</span>
              Introducing RiskCloud: Next-Gen AI Process Safety
            </motion.div>

            <h1 className="heading-xl text-[clamp(2.5rem,5.5vw,4.25rem)] text-ink">
              {headlineLines.map((line, index) => (
                <HeroLine
                  key={line.text}
                  delay={0.12 + index * 0.1}
                  className={
                    line.gradient
                      ? "bg-gradient-to-r from-accent-violet via-accent to-accent-cyan bg-clip-text text-transparent"
                      : undefined
                  }
                >
                  {line.text}
                </HeroLine>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
              className="mt-7 max-w-xl text-lg leading-[1.55] text-ink-soft"
            >
              Break free from legacy, isolated desktop silos. Move from static
              document-based risk management to real-time, enterprise-wide risk
              visibility and control.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-pill btn-pill-fill group"
              >
                <span>Request Enterprise Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#product-tour"
                whileHover={{ x: 4 }}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/80 shadow-sm">
                  <Play className="h-3.5 w-3.5 fill-current text-accent" />
                </span>
                Watch 1-Min Product Tour
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
              className="scrolldown mt-12 hidden sm:flex"
            >
              <span className="scrolldown-line" aria-hidden="true" />
              Scroll to explore
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent-violet/12 via-transparent to-accent-cyan/12 blur-2xl" />
            <DashboardMockup />
          </motion.div>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}
