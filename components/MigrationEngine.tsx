"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileUp, RefreshCw, Zap } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: FileUp,
    title: "Adapt & Parse",
    description:
      "Upload your existing .pha files and parse HTML documentation. Up to 2 weeks of manual effort — fully automated.",
    duration: "Automated",
  },
  {
    step: "02",
    icon: RefreshCw,
    title: "Structure",
    description:
      "Generate ultra-structured data in JSON format instantly. Every node, deviation, cause, and safeguard preserved with full fidelity.",
    duration: "Instant",
  },
  {
    step: "03",
    icon: Zap,
    title: "Import",
    description:
      "Inject natively into your RiskCloud workspace in less than 1 minute — automatically. Zero data loss. Zero manual re-entry.",
    duration: "< 1 Minute",
  },
];

export default function MigrationEngine() {
  return (
    <section id="migration" className="relative bg-section py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-eyebrow">
              <span className="dot">✸</span> The 1-Minute PHA-Pro Migration Engine
            </p>
            <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
              Zero Data Loss.{" "}
              <span className="bg-gradient-to-r from-accent-violet via-accent to-accent-cyan bg-clip-text text-transparent">
                Seamless PHA-Pro Migration.
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Protect your historical PHA investments with minimal manual effort.
              Keep your{" "}
              <code className="rounded bg-accent/10 px-1.5 py-0.5 font-mono text-sm text-accent">
                .pha
              </code>{" "}
              files — we handle the rest.
            </p>
            <p className="mt-4 text-sm text-text-muted">
              Our proprietary migration engine has processed thousands of legacy
              PHA-Pro projects, preserving complete audit trails, action items,
              and safeguard linkages.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute top-8 right-8 left-8 hidden h-px bg-gradient-to-r from-accent-violet/30 via-accent/30 to-accent-cyan/30 lg:block" />

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="glass-card glass-card-hover relative rounded-2xl p-6 lg:p-8"
                >
                  <div className="flex items-start gap-5">
                    <div className="relative shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/8">
                        <step.icon className="h-5 w-5 text-accent" />
                      </div>
                      <span className="font-mono absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-page">
                        {step.step}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="heading-md text-lg text-ink">{step.title}</h3>
                        <span className="font-mono-label shrink-0 !text-[10px] text-accent">
                          {step.duration}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="mt-4 flex justify-center lg:hidden">
                      <ArrowRight className="h-4 w-4 rotate-90 text-accent/40" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
