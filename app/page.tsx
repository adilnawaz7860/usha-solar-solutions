import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HelpCircle,
  Home as HomeIcon,
  Phone,
  Sun,
  Store,
} from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { SERVICES, BRAND_SLOTS } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { Button } from "@/components/ui/button";
import { InstagramIcon, WhatsappIcon } from "@/components/SocialIcons";
import { Icon } from "@/components/Icon";
import HeroSunWidget from "@/components/HeroSunWidget";
import EnergyFlow from "@/components/EnergyFlow";
import SavingsCalculator from "@/components/SavingsCalculator";

const FAQS = [
  {
    q: "What does Usha Solar Solutions supply?",
    a: "Solar panels, inverters, batteries, rooftop mounting structures, cables and BOS accessories, and solar lights — for end customers and for local retailers buying in bulk.",
  },
  {
    q: "Do you serve both households and local retailers?",
    a: "Yes. Homeowners, shops and farms can enquire about a system for their own use, and local shop owners / electricians can enquire about wholesale supply under the For Retailers page.",
  },
  {
    q: "How do I get a price or system quotation?",
    a: "Call or WhatsApp +91 9807821688, or use any enquiry form on this site. Forms open WhatsApp with your details prefilled so our team can reply with current pricing and availability.",
  },
  {
    q: "How accurate is the savings estimator?",
    a: "It is an indicative estimate based on editable placeholder assumptions stored in data/config.ts. Actual generation, savings and scheme eligibility depend on your roof, tariff, usage, and current official rules.",
  },
  {
    q: "Where are you located?",
    a: "[PLACEHOLDER: Add your verified business address and service area here before publishing.]",
  },
];

export default function HomePage() {
  const customerWhatsapp = whatsappLink(
    "Hello Usha Solar Solutions, I would like to enquire about a solar system for my home / shop / farm."
  );
  const retailerWhatsapp = whatsappLink(
    "Hello Usha Solar Solutions, I am a local retailer and would like to enquire about bulk supply."
  );

  return (
    <div className="space-y-16 pb-20 sm:space-y-20">
      {/* Hero: custom split layout, not a generic centered template */}
      <section className="relative overflow-hidden bg-navy pb-16 pt-12 text-white sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-sun/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-sun/30 bg-sun/10 px-3.5 py-1.5 text-xs font-semibold text-sun">
              <Sun className="h-4 w-4 animate-ray-pulse" aria-hidden="true" />
              Usha Solar Solutions
            </span>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Solar panels & equipment,{" "}
              <span className="text-sun">for your roof or your shop.</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Buy solar panels, inverters, batteries, mounting structures and accessories for your home, shop or farm — or partner with us as a local retailer looking for a reliable equipment vendor.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={customerWhatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="h-4 w-4" /> Enquire as a Customer
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10">
                <Link href="/dealers">
                  <Store className="h-4 w-4 text-sun" /> I am a Retailer
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-white/75">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-sun" /> Direct phone & WhatsApp</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-sun" /> Retail & bulk enquiries</span>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-sun"
              >
                <InstagramIcon className="h-4 w-4" /> {CONTACT_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroSunWidget />
          </div>
        </div>
      </section>

      {/* Two audience paths: intentionally asymmetric editorial layout */}
      <section aria-label="Choose your path" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="rounded-3xl border border-line bg-surface p-7 shadow-sm lg:col-span-3">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun/15 text-navy dark:text-sun">
                <HomeIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">For customers</p>
                <h2 className="font-heading text-2xl font-bold text-fg">Homes, shops & farms</h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Tell us your monthly electricity bill, roof type and whether you want on-grid, off-grid, or hybrid equipment. We will help you choose a suitable size and share a quotation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href={customerWhatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="h-4 w-4" /> WhatsApp Us
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={`tel:${CONTACT_INFO.phone}`}>
                  <Phone className="h-4 w-4 text-leaf dark:text-emerald-400" /> {CONTACT_INFO.phone}
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-3xl bg-leaf p-7 text-white shadow-sm lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <Building2 className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/75">For local retailers</p>
                <h2 className="font-heading text-2xl font-bold">Bulk & wholesale supply</h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/85">
              Shop owners, electrical contractors and dealers can send a bulk requirement list for panels, inverters, batteries and BOS material.
            </p>
            <div className="mt-6">
              <Button asChild variant="default" className="w-full bg-white text-navy hover:bg-white/90">
                <Link href="/dealers">Open Dealer Enquiry <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <a
                href={retailerWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-white/90 underline underline-offset-4 hover:text-white"
              >
                <WhatsappIcon className="h-4 w-4" /> Or chat directly on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Source content placeholder list */}
      <section aria-labelledby="services-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">What we offer</span>
            <h2 id="services-heading" className="mt-2 font-heading text-3xl font-bold text-fg">
              Solar equipment & support
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              English placeholder copy — review against the Hindi source image and edit in <code>data/services.ts</code>.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="self-start">
            <Link href="/products">Browse all products <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.id} className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-subtle text-navy dark:bg-sun/15 dark:text-sun">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-sun/10 px-2.5 py-1 text-[11px] font-bold text-fg">
                  {service.badgeEn}
                </span>
              </div>
              <h3 className="font-heading text-base font-bold text-fg">{service.titleEn}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{service.descEn}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Energy flow */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EnergyFlow />
      </section>

      {/* Savings estimator */}
      <section aria-label="Savings estimator" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SavingsCalculator />
      </section>

      {/* Product categories: horizontal band instead of another uniform card grid */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">Product categories</span>
              <h2 id="categories-heading" className="mt-2 font-heading text-2xl font-bold text-fg sm:text-3xl">
                Equipment we supply
              </h2>
            </div>
            <Button asChild variant="navy" size="sm">
              <Link href="/products">View product catalog <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 6).map((p) => (
              <li key={p.id} className="flex min-w-0 items-center gap-4 rounded-2xl border border-line bg-subtle p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-navy shadow-sm dark:bg-sun/15 dark:text-sun">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">{p.category}</p>
                  <p className="truncate font-heading text-sm font-bold text-fg">
                    {p.name.replace(/\s*\[PLACEHOLDER:[^\]]*\]/g, "")}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Brand strip */}
      <section className="bg-navy py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-sun">Brands we stock</p>
          <p className="mt-1 text-xs text-white/75">Panels, inverters and batteries from trusted Indian brands</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {BRAND_SLOTS.map((b) => (
              <span key={b.name} className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">
            <HelpCircle className="h-4 w-4" /> Quick answers
          </span>
          <h2 id="faq-heading" className="mt-2 font-heading text-3xl font-bold text-fg">Frequently asked questions</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-2xl border border-line bg-surface p-5 shadow-sm open:border-sun/50">
              <summary className="cursor-pointer list-none font-heading text-sm font-bold text-fg marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="text-sun transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </span>
              </summary>
              <p className="mt-3 text-xs leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-sun p-7 text-navy sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">Ready to talk solar?</h2>
            <p className="mt-2 max-w-xl text-sm font-medium text-navy/85">
              Call or WhatsApp {CONTACT_INFO.phone} for product availability and quotations, or follow {CONTACT_INFO.instagramHandle}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="navy">
              <a href={customerWhatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="h-4 w-4" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="border-navy/30 bg-white/60 text-navy hover:bg-white">
              <Link href="/contact">Contact page <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
