"use client";

import React from "react";
import { Sun, Zap, Home, BatteryCharging } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const STAGES = [
  {
    step: "01",
    title: "Sunlight",
    text: "Sunlight falls on your rooftop solar panels during the day.",
    icon: Sun,
    color: "text-sun",
    bg: "bg-sun/15",
  },
  {
    step: "02",
    title: "Solar Panels",
    text: "Panels convert sunlight into DC electricity.",
    icon: Sun,
    color: "text-navy",
    bg: "bg-navy/10",
  },
  {
    step: "03",
    title: "Inverter",
    text: "The inverter converts DC into AC power for your appliances.",
    icon: Zap,
    color: "text-navy",
    bg: "bg-navy/10",
  },
  {
    step: "04",
    title: "Home & Battery",
    text: "Power runs your home; hybrid setups can store surplus in a battery.",
    icon: Home,
    color: "text-leaf",
    bg: "bg-leaf/10",
  },
];

export default function EnergyFlow() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="energy-flow-heading" className="rounded-3xl border border-navy/15 bg-navy p-6 text-white shadow-sm sm:p-10">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <span className="inline-flex rounded-full border border-sun/30 bg-sun/10 px-3 py-1 text-xs font-semibold text-sun">
          How a solar system works
        </span>
        <h2 id="energy-flow-heading" className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
          From sunlight to your home
        </h2>
      </div>

      {/* Animated energy flow line */}
      <div className="relative mb-8 hidden overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-6 py-5 md:block">
        <svg viewBox="0 0 1000 60" className="h-14 w-full" role="img" aria-label="Energy flow: sun to panels to inverter to home and battery">
          <defs>
            <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5A300" />
              <stop offset="50%" stopColor="#F5A300" />
              <stop offset="100%" stopColor="#1F7A4D" />
            </linearGradient>
          </defs>
          <path d="M 40 30 H 960" fill="none" stroke="url(#flowGrad)" strokeWidth="3" strokeDasharray="10 10" opacity="0.8">
            {!reduceMotion && (
              <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.6s" repeatCount="indefinite" />
            )}
          </path>
          {[60, 300, 560, 820, 950].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="30" r="16" fill="#0F2A4A" stroke={i === 4 ? "#1F7A4D" : "#F5A300"} strokeWidth="2" />
              <text x={x} y="35" textAnchor="middle" fontSize="14">
                {["☀️", "☀️", "⚡", "🏠", "🔋"][i]}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.li
              key={s.step}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: reduceMotion ? 0 : idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${s.bg} ${s.color}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sun">Step {s.step}</div>
              <h3 className="mt-1 font-heading text-base font-bold text-white">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">{s.text}</p>
            </motion.li>
          );
        })}
      </ol>

      <p className="mt-5 flex items-center gap-2 text-[11px] text-white/70">
        <BatteryCharging className="h-4 w-4 text-sun" aria-hidden="true" />
        System design varies between on-grid, off-grid and hybrid setups.
      </p>
    </section>
  );
}
