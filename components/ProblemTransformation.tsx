"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

const legacyItems = [
  "Desktop-bound software with offline project files",
  "Static reports with no real-time visibility",
  "Disconnected data silos across sites and teams",
  "Browser locked into ancient IE/OCX technology",
  "No native SIL verification capabilities",
];

const riskCloudItems = [
  "100% cloud-based, modern browser accessible (Chrome, Edge, Safari, Firefox)",
  "Centralized project management across the enterprise",
  "Fully connected HAZOP → LOPA → SIL → SRS → BowTie loop",
  "Dynamic, real-time risk monitoring and control",
  "AI-powered analysis with enterprise-grade security",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export default function ProblemTransformation() {
  return (
    <section id="solutions" className="relative bg-section py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="section-eyebrow">
            <span className="dot">✸</span> Why Replace Legacy Systems
          </p>
          <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
            From Legacy Silos to Connected Risk Intelligence
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Legacy platforms like Sphera PHA-Pro and Stature were built for a
            different era. RiskCloud delivers the connected, cloud-native
            architecture modern EHS enterprises demand.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50">
                <XCircle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="heading-md text-lg text-ink">The Old Way</h3>
                <p className="text-sm text-text-muted">Legacy Desktop Workflow</p>
              </div>
            </div>

            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {legacyItems.map((item) => (
                <motion.li
                  key={item}
                  variants={itemVariants}
                  className="flex items-start gap-3 text-sm text-ink-soft"
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="ai-glow-border glass-card rounded-2xl p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <CheckCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="heading-md text-lg text-ink">The RiskCloud Way</h3>
                <p className="text-sm text-accent">Modern Connected Ecosystem</p>
              </div>
            </div>

            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {riskCloudItems.map((item) => (
                <motion.li
                  key={item}
                  variants={itemVariants}
                  className="flex items-start gap-3 text-sm text-ink-soft"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
