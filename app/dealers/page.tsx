"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, MessageSquare, Phone, Store } from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { BRAND_SLOTS } from "@/data/services";
import { Button } from "@/components/ui/button";

const dealerSchema = z.object({
  shopName: z.string().trim().min(2, "Please enter your shop name"),
  city: z.string().trim().min(2, "Please enter your city"),
  contactPerson: z.string().trim().min(2, "Please enter a contact name"),
  phone: z.string().trim().min(8, "Please enter a valid phone number"),
  products: z.string().min(1, "Please select products"),
  quantity: z.string().min(1, "Please select an approximate quantity"),
});

type DealerFormValues = z.infer<typeof dealerSchema>;

const fieldClass =
  "w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-xs font-medium text-fg placeholder:text-muted focus:border-sun focus:outline-none";

export default function DealersPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DealerFormValues>({
    resolver: zodResolver(dealerSchema),
    defaultValues: {
      shopName: "",
      city: "",
      contactPerson: "",
      phone: "",
      products: "Solar Panels",
      quantity: "10-50 units",
    },
  });

  const onSubmit = (values: DealerFormValues) => {
    const text = [
      "Hello Usha Solar Solutions,",
      "",
      "I am a local retailer / dealer sending a bulk enquiry.",
      `Shop Name: ${values.shopName}`,
      `City: ${values.city}`,
      `Contact Person: ${values.contactPerson}`,
      `Phone: ${values.phone}`,
      `Products Needed: ${values.products}`,
      `Estimated Quantity: ${values.quantity}`,
      "",
      "Please share current wholesale terms and availability.",
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">
          <Store className="h-4 w-4" /> For local retailers & dealers
        </span>
        <h1 className="font-heading text-3xl font-extrabold text-fg sm:text-5xl">
          Buy solar equipment as our retail partner
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Local shop owners, electrical contractors and dealers can send a bulk requirement for solar panels, inverters, batteries, structures and accessories. Your enquiry opens WhatsApp with all details prefilled.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Bulk enquiry form */}
        <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-9 lg:col-span-7">
          <h2 className="font-heading text-xl font-bold text-fg sm:text-2xl">Bulk enquiry form</h2>
          <p className="mt-1 text-xs text-muted">Fields marked * are required. No account or backend needed.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="shopName" className="mb-1 block text-xs font-semibold text-fg">Shop / business name *</label>
                <input id="shopName" {...register("shopName")} placeholder="e.g. Your Electricals" className={fieldClass} />
                {errors.shopName && <p className="mt-1 text-[11px] text-red-700">{errors.shopName.message}</p>}
              </div>
              <div>
                <label htmlFor="city" className="mb-1 block text-xs font-semibold text-fg">City / district *</label>
                <input id="city" {...register("city")} placeholder="e.g. Your City" className={fieldClass} />
                {errors.city && <p className="mt-1 text-[11px] text-red-700">{errors.city.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contactPerson" className="mb-1 block text-xs font-semibold text-fg">Contact person *</label>
                <input id="contactPerson" {...register("contactPerson")} placeholder="Your name" className={fieldClass} />
                {errors.contactPerson && <p className="mt-1 text-[11px] text-red-700">{errors.contactPerson.message}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-xs font-semibold text-fg">Mobile / WhatsApp *</label>
                <input id="phone" type="tel" {...register("phone")} placeholder="9807821688" className={fieldClass} />
                {errors.phone && <p className="mt-1 text-[11px] text-red-700">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="products" className="mb-1 block text-xs font-semibold text-fg">Products interested in</label>
                <select id="products" {...register("products")} className={fieldClass}>
                  <option>Solar Panels</option>
                  <option>Inverters (On-Grid / Hybrid)</option>
                  <option>Batteries (Tubular / Lithium)</option>
                  <option>Mounting Structures & BOS</option>
                  <option>Solar Lights</option>
                  <option>Complete Equipment Range</option>
                </select>
              </div>
              <div>
                <label htmlFor="quantity" className="mb-1 block text-xs font-semibold text-fg">Approximate quantity</label>
                <select id="quantity" {...register("quantity")} className={fieldClass}>
                  <option>Under 10 units</option>
                  <option>10-50 units</option>
                  <option>50+ units</option>
                  <option>Not sure yet — share catalog & terms</option>
                </select>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              <MessageSquare className="h-4 w-4" /> Send Bulk Enquiry on WhatsApp
            </Button>
          </form>
        </div>

        {/* Side info */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl bg-navy p-7 text-white">
            <h2 className="font-heading text-xl font-bold">How dealer enquiries work</h2>
            <ol className="mt-5 space-y-4 text-xs text-white/80">
              {[
                "Fill in your shop, city and product requirements above.",
                "Your browser opens WhatsApp with the message prefilled.",
                "Share your requirement list and ask for current terms, availability and dispatch details.",
              ].map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun text-[11px] font-bold text-navy">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="text-xs text-white/65">Prefer to call directly?</p>
              <a href={`tel:${CONTACT_INFO.phone}`} className="mt-1 inline-flex items-center gap-2 font-heading text-lg font-bold text-sun">
                <Phone className="h-4 w-4" /> {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-7">
            <h2 className="font-heading text-base font-bold text-fg">Brands stocked</h2>
            <p className="mt-1 text-[11px] text-muted">Popular Indian solar brands for retail supply</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {BRAND_SLOTS.map((b) => (
                <span key={b.name} className="rounded-lg border border-line bg-subtle px-3 py-1.5 text-xs font-medium text-fg/80">
                  {b.name}
                </span>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-leaf dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Want to see the full catalog?
            </p>
            <Button asChild variant="ghost" size="sm" className="mt-1 px-0">
              <Link href="/products">Browse product categories <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
