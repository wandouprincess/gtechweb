import { MapPin } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "RiskCloud Platform", href: "#solutions" },
    { label: "AI Capabilities", href: "#ai-capabilities" },
    { label: "PHA-Pro Migration", href: "#migration" },
    { label: "Product Tour", href: "#product-tour" },
  ],
  Company: [
    { label: "About GTechnology", href: "#about" },
    { label: "Leadership", href: "#about" },
    { label: "Careers", href: "mailto:careers@gtech-ai.com" },
    { label: "News", href: "https://gtech-ai.com" },
  ],
  Security: [
    { label: "Trust & Compliance", href: "#trust" },
    { label: "ISO 27001", href: "#trust" },
    { label: "TÜV Certification", href: "#trust" },
    { label: "Data Privacy", href: "#trust" },
  ],
  Contact: [
    { label: "contact@gtech-ai.com", href: "mailto:contact@gtech-ai.com" },
    { label: "Book a Demo", href: "#contact" },
    { label: "Technical Support", href: "mailto:support@gtech-ai.com" },
    { label: "gtech-ai.com", href: "https://gtech-ai.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-page">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet/20 to-accent-indigo/20">
                <span className="font-display text-sm text-accent">G</span>
              </div>
              <span className="font-display text-lg text-ink">GTechnology</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Next-generation connected, cloud-based process risk analysis and
              dynamic risk management for industrial enterprises.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-mono-label text-ink">{category}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-start gap-2 font-mono text-xs text-text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Shanghai HQ: B-1515, Senlan Meihuan Building, Pudong
              </span>
            </div>
            <div className="flex items-start gap-2 font-mono text-xs text-text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>US Hub: Boston, MA</span>
            </div>
          </div>

          <p className="font-mono text-xs text-text-muted">
            &copy; {new Date().getFullYear()} GTechnology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
