"use client";

import { motion } from "framer-motion";
import { Activity, Building2, Layers, Network } from "lucide-react";

const modules = [
  {
    icon: Network,
    title: "Connected PHA Modules",
    description:
      "Seamlessly link HAZOP, LOPA, SIL, SRS, and BowTie in one unified workspace. Every analysis feeds the next — no manual data transfer, no broken traceability.",
    span: "lg:col-span-2",
    accent: "from-accent-violet/10 to-transparent",
  },
  {
    icon: Layers,
    title: "Advanced Quantitative Risk",
    description:
      "Integrated QRA, Dow/Mond Index, FTA, ETA, and Consequence Modeling with fire, explosion, and toxic release overlay capabilities.",
    span: "lg:col-span-1",
    accent: "from-accent-indigo/10 to-transparent",
  },
  {
    icon: Activity,
    title: "Dynamic Risk Control",
    description:
      "Go beyond static analysis. Real-time monitoring connects risk analysis results directly to site-level DCS and operational data for live risk visibility.",
    span: "lg:col-span-1",
    accent: "from-accent/8 to-transparent",
  },
  {
    icon: Building2,
    title: "Enterprise Management",
    description:
      "Structured change review (MOC), closed-loop action tracking, and root-cause incident management — all integrated into your risk workflow.",
    span: "lg:col-span-2",
    accent: "from-accent-cyan/8 to-transparent",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProductEcosystem() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="section-eyebrow">
            <span className="dot">✸</span> Core Product Ecosystem
          </p>
          <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
            One Platform. Every Risk Discipline Connected.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            RiskCloud unifies process hazard analysis, quantitative risk
            assessment, and enterprise governance into a single, cloud-native
            ecosystem built for industrial scale.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {modules.map((mod) => (
            <motion.div
              key={mod.title}
              variants={cardVariants}
              className={`glass-card glass-card-hover group relative overflow-hidden rounded-2xl p-8 ${mod.span}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${mod.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-page/80 transition-colors group-hover:border-accent/30">
                  <mod.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="heading-md text-xl text-ink">{mod.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {mod.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
