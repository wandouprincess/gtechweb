"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="ai-glow-border relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/8 via-surface/90 to-accent-cyan/8" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="gradient-orb orb-violet top-0 right-0 h-64 w-64 opacity-30" />

          <div className="relative px-8 py-16 text-center sm:px-16 lg:py-20">
            <h2 className="heading-lg text-3xl text-ink sm:text-4xl">
              Ready to upgrade your enterprise risk strategy?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">
              Join 400+ leading industrial and chemical enterprises who trust
              RiskCloud for connected, AI-powered process safety management.
            </p>

            <motion.a
              href="mailto:contact@gtech-ai.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-pill btn-pill-fill group mt-10"
            >
              <span>Schedule Executive Briefing</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
