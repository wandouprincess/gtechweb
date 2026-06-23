"use client";

import { motion } from "framer-motion";
import { Layers, Network, Play, Shield } from "lucide-react";

const tourHighlights = [
  {
    icon: Network,
    title: "Connected PHA Loop",
    description: "HAZOP through BowTie in one unified workspace",
  },
  {
    icon: Layers,
    title: "Quantitative Risk",
    description: "QRA, FTA, and consequence modeling integrated",
  },
  {
    icon: Shield,
    title: "AI Risk Intelligence",
    description: "AI-HAZOP and intelligent alarm management",
  },
];

export default function ProductTour() {
  return (
    <section id="product-tour" className="relative py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="section-eyebrow">
            <span className="dot">✸</span> Product Tour
          </p>
          <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
            See RiskCloud in Action
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            A one-minute walkthrough of the connected risk management platform
            built for industrial, chemical, and EHS enterprises.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto mt-12 max-w-4xl"
        >
          <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent-violet/10 via-transparent to-accent-cyan/10 blur-2xl" />

          <div className="glass-card relative overflow-hidden rounded-2xl">
            <div className="relative aspect-video bg-gradient-to-br from-section to-page">
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="gradient-orb orb-violet top-1/4 left-1/4 h-48 w-48 opacity-40" />
              <div className="gradient-orb orb-cyan bottom-1/4 right-1/4 h-40 w-40 opacity-35" />

              <div className="relative flex h-full flex-col items-center justify-center gap-6 p-8">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex h-20 w-20 items-center justify-center rounded-full border border-accent/30 bg-surface shadow-lg shadow-accent/10 transition-all hover:border-accent/50 hover:shadow-xl hover:shadow-accent/15"
                  aria-label="Play product tour video"
                >
                  <Play className="ml-1 h-8 w-8 fill-accent text-accent transition-transform group-hover:scale-110" />
                </motion.button>
                <div className="text-center">
                  <p className="heading-md text-lg text-ink">1-Minute Product Tour</p>
                  <p className="mt-1 text-sm text-text-muted">
                    Connected risk analysis from HAZOP to BowTie
                  </p>
                </div>
              </div>

              <div className="absolute right-0 bottom-0 left-0 h-1 bg-border">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-violet via-accent to-accent-cyan"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "35%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {tourHighlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-card glass-card-hover rounded-xl p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <item.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="heading-md text-sm text-ink">{item.title}</h3>
              <p className="mt-2 text-xs text-text-muted">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
