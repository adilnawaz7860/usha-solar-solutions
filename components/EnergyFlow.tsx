"use client";

import React from "react";
import { Sun, Zap, Home, BatteryCharging, PanelTop } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const STAGES = [
  {
    step: "01",
    title: "Sunlight",
    text: "Sunlight falls on your rooftop solar panels during the day.",
    icon: Sun,
    color: "text-navy dark:text-sun",
    bg: "bg-navy/10 dark:bg-sun/15",
  },
  {
    step: "02",
    title: "Solar Panels",
    text: "Panels convert sunlight into DC electricity.",
    icon: PanelTop,
    color: "text-navy dark:text-sun",
    bg: "bg-navy/10 dark:bg-sun/15",
  },
  {
    step: "03",
    title: "Inverter",
    text: "The inverter converts DC into AC power for your appliances.",
    icon: Zap,
    color: "text-navy dark:text-sun",
    bg: "bg-navy/10 dark:bg-sun/15",
  },
  {
    step: "04",
    title: "Home & Battery",
    text: "Power runs your home; hybrid setups can store surplus in a battery.",
    icon: Home,
    color: "text-leaf dark:text-emerald-400",
    bg: "bg-leaf/10 dark:bg-emerald-400/15",
  },
];

const FLOW_NODES = [
  { icon: Sun, label: "Sun" },
  { icon: PanelTop, label: "Panels" },
  { icon: Zap, label: "Inverter" },
  { icon: Home, label: "Home" },
  { icon: BatteryCharging, label: "Battery" },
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

      {/* Animated energy flow line using Lucide icons */}
      <div className="relative mb-8 hidden rounded-2xl border border-white/10 bg-white/5 px-6 py-5 md:block">
        <div className="absolute left-12 right-12 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden">
          <div
            className="h-full w-full bg-gradient-to-r from-sun via-sun to-leaf opacity-80"
            style={
              reduceMotion
                ? undefined
                : {
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #F5A300 0 10px, transparent 10px 20px)",
                    animation: "energy-flow 1.6s linear infinite",
                  }
            }
          />
        </div>
        <ol className="relative grid grid-cols-5 items-center">
          {FLOW_NODES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-1.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sun bg-navy text-sun">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold text-white/85">{label}</span>
            </li>
          ))}
        </ol>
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
