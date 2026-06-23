"use client";

import { motion } from "framer-motion";
import { Clock, Globe, MapPin, MessageCircle } from "lucide-react";

const timeline = [
  {
    status: "Current",
    icon: MessageCircle,
    title: "Full APAC Coverage",
    description:
      "Remote online chat and virtual workflows providing comprehensive support across the Asia-Pacific region.",
    active: true,
  },
  {
    status: "6–12 Months",
    icon: Globe,
    title: "Global 24/7 Expansion",
    description:
      "Onboarding native English-speaking support teams to provide 24/7 global multi-time zone coverage across North America, South America, and Europe.",
    active: false,
  },
];

export default function GlobalSupport() {
  return (
    <section id="about" className="relative bg-section py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="section-eyebrow">
            <span className="dot">✸</span> Global Support & Leadership
          </p>
          <h2 className="heading-lg mt-4 text-3xl text-ink sm:text-4xl">
            Global Expertise. Localized Support.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="ai-glow-border glass-card rounded-2xl bg-surface/80 p-8 lg:col-span-2"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-accent-violet/10 to-accent-cyan/10">
              <span className="font-display text-2xl text-accent">FK</span>
            </div>

            <h3 className="heading-md text-xl text-ink">Frank Kang</h3>
            <p className="mt-1 text-sm font-medium text-accent">
              Co-founder · Boston, US
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              PhD from The University of Texas. Former Senior Solutions Director
              at Sphera. Overseeing Global Business Deployment and building our
              24/7 technical support infrastructure.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-page/80 px-3 py-1 font-mono text-xs text-text-muted">
                <MapPin className="h-3 w-3" />
                Boston, MA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-page/80 px-3 py-1 font-mono text-xs text-text-muted">
                <Clock className="h-3 w-3" />
                US Eastern Time
              </span>
            </div>
          </motion.div>

          <div className="space-y-6 lg:col-span-3">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`glass-card glass-card-hover rounded-2xl p-8 ${
                  item.active ? "border-accent/25" : ""
                }`}
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                      item.active
                        ? "border-accent/25 bg-accent/10"
                        : "border-border bg-page/80"
                    }`}
                  >
                    <item.icon
                      className={`h-5 w-5 ${item.active ? "text-accent" : "text-text-muted"}`}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono-label rounded-full px-2.5 py-0.5 !text-[10px] ${
                          item.active
                            ? "bg-accent/10 text-accent"
                            : "bg-page text-text-muted"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="heading-md mt-2 text-lg text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
