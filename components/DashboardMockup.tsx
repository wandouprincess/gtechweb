"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "hazop", label: "HAZOP", x: 20, y: 70, color: "#6A4DFF" },
  { id: "lopa", label: "LOPA", x: 120, y: 40, color: "#6366F1" },
  { id: "sil", label: "SIL", x: 220, y: 70, color: "#7C5CFF" },
  { id: "srs", label: "SRS", x: 320, y: 40, color: "#6366F1" },
  { id: "bowtie", label: "BowTie", x: 420, y: 70, color: "#46C7FF" },
];

const connections = [
  ["hazop", "lopa"],
  ["lopa", "sil"],
  ["sil", "srs"],
  ["srs", "bowtie"],
];

const riskLevels = [
  { label: "Critical", value: 3, color: "#EF4444" },
  { label: "High", value: 8, color: "#F97316" },
  { label: "Medium", value: 14, color: "#EAB308" },
  { label: "Low", value: 42, color: "#22C55E" },
];

export default function DashboardMockup() {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-1 shadow-[0_28px_60px_-26px_rgba(12,12,18,0.18)] backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        </div>
        <span className="font-mono-label ml-2 !text-[10px] !normal-case !tracking-[0.12em] text-text-muted">
          RiskCloud Dashboard — Live Risk Topology
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span className="font-mono text-[10px] font-medium text-accent">Connected</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-px bg-border p-px">
        <div className="col-span-2 bg-page/70 p-4">
          <p className="font-mono-label mb-3 !text-[10px] text-text-muted">
            Connected Analysis Loop
          </p>
          <svg viewBox="0 0 520 130" className="h-auto w-full">
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6A4DFF" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#46C7FF" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {connections.map(([from, to], i) => {
              const a = nodeMap[from];
              const b = nodeMap[to];
              return (
                <motion.line
                  key={`${from}-${to}`}
                  x1={a.x + 56}
                  y1={a.y + 16}
                  x2={b.x}
                  y2={b.y + 16}
                  stroke="url(#lineGrad)"
                  strokeWidth="2"
                  className="flow-line"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
                />
              );
            })}

            {nodes.map((node, i) => (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width="56"
                  height="32"
                  rx="6"
                  fill={`${node.color}14`}
                  stroke={node.color}
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <text
                  x={node.x + 28}
                  y={node.y + 20}
                  textAnchor="middle"
                  fill={node.color}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  {node.label}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>

        <div className="bg-page/70 p-4">
          <p className="font-mono-label mb-3 !text-[10px] text-text-muted">
            Risk Distribution
          </p>
          <div className="space-y-2">
            {riskLevels.map((level, i) => (
              <motion.div
                key={level.label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-2"
              >
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: level.color }}
                />
                <span className="flex-1 text-[10px] text-text-muted">
                  {level.label}
                </span>
                <span className="font-mono text-[10px] font-semibold text-ink">
                  {level.value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-span-3 grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {[
            { label: "Active Nodes", value: "847" },
            { label: "Open Actions", value: "23" },
            { label: "SIL Verified", value: "98.2%" },
            { label: "AI Insights", value: "12 New" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="bg-surface/90 px-4 py-3"
            >
              <p className="text-[10px] text-text-muted">{stat.label}</p>
              <p className="font-display mt-0.5 text-sm text-ink">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
