"use client";

import React, { useState } from "react";
import { Calculator, Info, ArrowRight } from "lucide-react";
import { ESTIMATOR_CONFIG, whatsappLink } from "@/data/config";
import { Button } from "@/components/ui/button";

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(3500);
  const c = ESTIMATOR_CONFIG;

  // Indicative calculation using the single config file above
  const monthlyUnits = monthlyBill / c.tariffPerUnit;
  const dailyUnits = monthlyUnits / c.daysPerMonth;
  const suggestedKw = Math.max(
    1,
    Math.round((dailyUnits / (c.sunHoursPerDay * c.performanceRatio)) * 10) / 10
  );
  const estimatedMonthlySavings = Math.round(monthlyBill * c.billOffsetFraction);
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const grossCost = Math.round(suggestedKw * c.indicativeCostPerKw);
  const indicativeBenefit =
    suggestedKw <= 3
      ? c.indicativeSchemeBenefitUpTo3Kw
      : c.indicativeSchemeBenefitAbove3Kw;
  const netEstimate = Math.max(
    c.minIndicativeNetCost,
    grossCost - indicativeBenefit
  );

  const whatsappUrl = whatsappLink(
    `Hello Usha Solar Solutions, my monthly electricity bill is about Rs ${monthlyBill}. Please share a quotation for a ~${suggestedKw} kW solar system.`
  );

  return (
    <div className="grid gap-8 rounded-3xl border border-navy/15 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:items-center">
      <div className="space-y-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sun/30 bg-sun/10 px-3 py-1 text-xs font-semibold text-navy">
          <Calculator className="h-3.5 w-3.5" /> Interactive Estimate
        </span>
        <h2 className="text-2xl font-bold font-heading text-navy sm:text-3xl">
          Estimate your solar system size & savings
        </h2>
        <p className="text-sm text-ink/70">
          Move the slider to your average monthly electricity bill for an indicative system size and savings range.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-coolwhite p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <label htmlFor="monthly-bill" className="text-xs font-bold uppercase tracking-wide text-ink/70">
              Monthly electricity bill
            </label>
            <span className="font-heading text-2xl font-bold tabular-nums text-navy">
              ₹{monthlyBill.toLocaleString("en-IN")}
            </span>
          </div>
          <input
            id="monthly-bill"
            type="range"
            min={1000}
            max={25000}
            step={500}
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-sun"
          />
          <div className="mt-2 flex justify-between text-[11px] text-ink/70">
            <span>₹1,000</span>
            <span>₹10,000</span>
            <span>₹25,000+</span>
          </div>
        </div>

        <p className="flex items-start gap-2 text-xs text-ink/65">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
          <span>
            Estimate only. Calculations use placeholder assumptions in <code>data/config.ts</code> (₹{c.tariffPerUnit}/unit,{" "}
            {c.sunHoursPerDay} sun hours/day, {Math.round(c.performanceRatio * 100)}% performance ratio,{" "}
            {Math.round(c.billOffsetFraction * 100)}% bill offset). Actual savings, costs and scheme eligibility depend on your bill, roof, and current official rules.
          </span>
        </p>
      </div>

      <div className="space-y-5 rounded-2xl border border-navy/10 bg-coolwhite p-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[11px] font-semibold uppercase text-ink/60">Suggested size</div>
            <div className="mt-1 font-heading text-2xl font-bold tabular-nums text-navy">
              {suggestedKw} <span className="text-base font-semibold">kW</span>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[11px] font-semibold uppercase text-ink/60">Est. monthly savings</div>
            <div className="mt-1 font-heading text-2xl font-bold tabular-nums text-leaf">
              ₹{estimatedMonthlySavings.toLocaleString("en-IN")}
            </div>
          </div>
        </div>

        <dl className="space-y-2.5 text-xs">
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <dt className="text-ink/65">Estimated annual savings</dt>
            <dd className="font-bold text-navy">₹{estimatedAnnualSavings.toLocaleString("en-IN")}</dd>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <dt className="text-ink/65">Indicative gross system cost</dt>
            <dd className="font-bold text-navy">₹{grossCost.toLocaleString("en-IN")} <span className="text-[10px] font-normal text-ink/65">(placeholder)</span></dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/65">Indicative net cost after placeholder scheme benefit</dt>
            <dd className="font-bold text-navy">₹{netEstimate.toLocaleString("en-IN")}</dd>
          </div>
        </dl>

        <Button asChild variant="default" className="w-full">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Request an exact quotation <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
}
