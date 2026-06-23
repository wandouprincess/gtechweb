"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, Shield, Sparkles } from "lucide-react";

const aiFeatures = [
  {
    icon: Brain,
    title: "AI-HAZOP",
    badge: "Multi-Agent Reasoning",
    description:
      "Powered by multi-agent role-based skill reasoning. Automatically generates structured HAZOP content — deviations, causes, and safeguards — by fusing open-source large language models with enterprise private models.",
    highlights: [
      "Role-based multi-agent skill reasoning engine",
      "Structured deviation, cause, and safeguard generation",
      "Hybrid open-source + enterprise private LLM fusion",
      "AI Image Recognition for automated P&ID document parsing",
      "Equipment tag and piping connection extraction from engineering drawings",
    ],
  },
  {
    icon: Shield,
    title: "Intelligent Alarm Management",
    badge: "Root Cause Diagnosis",
    description:
      "Transforms abnormal condition handling. Automatically aggregates multi-source alarms, filters true anomalies, diagnoses root causes (e.g., bearing wear, temperature rise), and pushes standardized response instructions to frontline teams.",
    highlights: [
      "Multi-source alarm aggregation and filtering",
      "Automated root cause diagnosis",
      "Standardized response instructions to frontline teams",
    ],
  },
];

export default function AIRiskIntelligence() {
  return (
    <section id="ai-capabilities" className="relative bg-section py-24 lg:py-32">
      <div className="gradient-orb orb-violet top-1/2 left-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-35 animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="section-eyebrow mb-4 inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            AI Risk Intelligence
          </div>
          <h2 className="heading-lg text-3xl text-ink sm:text-4xl">
            Specialized AI Built for{" "}
            <span className="bg-gradient-to-r from-accent-violet via-accent to-accent-cyan bg-clip-text text-transparent">
              Process Safety
            </span>
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            GTechnology&apos;s AI capabilities aren&apos;t generic chatbots —
            they&apos;re purpose-built intelligence engines trained on process
            safety domain knowledge and enterprise operational data.
          </p>
        </motion.div>

        <div className="mt-16 space-y-6">
          {aiFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="ai-glow-border glass-card glass-card-hover group overflow-hidden rounded-2xl bg-surface/80"
            >
              <div className="grid gap-8 p-8 lg:grid-cols-5 lg:p-10">
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-accent/20 bg-gradient-to-br from-accent-violet/10 to-accent-cyan/10">
                      <feature.icon className="h-7 w-7 text-accent" />
                    </div>
                    <div>
                      <h3 className="heading-md text-2xl text-ink">
                        {feature.title}
                      </h3>
                      <span className="font-mono-label mt-1 inline-block !text-[11px] text-accent">
                        {feature.badge}
                      </span>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                    {feature.description}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <div className="grid gap-3">
                    {feature.highlights.map((highlight, i) => (
                      <motion.div
                        key={highlight}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-center gap-3 rounded-xl border border-border bg-page/60 px-4 py-3 transition-colors group-hover:border-accent/20"
                      >
                        <Cpu className="h-4 w-4 shrink-0 text-accent/70" />
                        <span className="text-sm text-ink-soft">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
