"use client";

import { motion } from "framer-motion";
import { Award, Building, Globe, Shield, Users } from "lucide-react";
import { MetricValue } from "./CountUp";

const metrics = [
  {
    icon: Award,
    value: "15+",
    label: "Years of Product Development & Industry Practice",
  },
  {
    icon: Building,
    value: "No.1",
    label: "Market Share in the Chemical Industry in China",
  },
  {
    icon: Users,
    value: "400+",
    label: "Major Enterprise Clients (SOEs & Multinationals)",
  },
  {
    icon: Shield,
    value: "8+",
    label: "National Standard Contributions",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Potential Global Sites Across 10+ Countries",
  },
];

const certifications = [
  {
    title: "TÜV Austria",
    subtitle: "Certificate of Conformity",
    description: "Functional Safety Verification",
  },
  {
    title: "ISO/IEC 27001:2022",
    subtitle: "Certified",
    description: "Information Security Management",
  },
  {
    title: "IS Security Level Protection",
    subtitle: "Record Filing Certified",
    description:
      "Information System Security Level Protection Record Filing Certified",
  },
];

export default function TrustSecurity() {
  return (
    <section id="trust" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="section-eyebrow">
            <span className="dot">✸</span> Enterprise Trust & Security
          </p>
          <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
            Proven at Scale. Certified for Trust.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Backed by over a decade of industry leadership, RiskCloud meets the
            highest standards of functional safety verification and information
            security compliance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <metric.icon className="h-5 w-5 text-accent" />
              </div>
              <p className="font-display text-2xl text-ink">
                <MetricValue value={metric.value} />
              </p>
              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="glass-card glass-card-hover flex flex-col items-center rounded-2xl p-8 text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-page/80">
                <Shield className="h-7 w-7 text-accent" />
              </div>
              <h3 className="heading-md text-lg text-ink">{cert.title}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{cert.subtitle}</p>
              <p className="mt-2 text-xs text-text-muted">{cert.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
