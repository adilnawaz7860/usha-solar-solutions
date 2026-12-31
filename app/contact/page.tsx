"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, MessageSquare, Phone } from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { Button } from "@/components/ui/button";
import { InstagramIcon, WhatsappIcon } from "@/components/SocialIcons";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(8, "Please enter a valid phone number"),
  enquiryType: z.string().min(1),
  message: z.string().trim().min(5, "Please describe your enquiry"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-coolwhite px-4 py-2.5 text-xs font-medium text-ink placeholder:text-ink/45 focus:border-sun focus:outline-none";

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      enquiryType: "Residential / home solar",
      message: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    const text = [
      "Hello Usha Solar Solutions,",
      "",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Enquiry: ${values.enquiryType}`,
      `Message: ${values.message}`,
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-leaf">Contact us</span>
        <h1 className="font-heading text-3xl font-extrabold text-navy sm:text-5xl">
          Get in touch with Usha Solar Solutions
        </h1>
        <p className="text-sm leading-relaxed text-ink/70">
          Call, WhatsApp, message on Instagram, or use the enquiry form — it opens WhatsApp with your details prefilled.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-5">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center gap-4 rounded-2xl bg-navy p-5 text-white transition-colors hover:bg-navy/95"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun/15 text-sun">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60">Phone</span>
              <span className="font-heading text-base font-bold">{CONTACT_INFO.phone}</span>
            </span>
          </a>

          <a
            href={whatsappLink("Hello Usha Solar Solutions, I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-leaf p-5 text-white transition-colors hover:bg-leaf/95"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <WhatsappIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/75">WhatsApp</span>
              <span className="font-heading text-base font-bold">{CONTACT_INFO.phone}</span>
            </span>
          </a>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-ink transition-colors hover:border-sun"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun/10 text-navy">
              <InstagramIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/70">Instagram</span>
              <span className="font-heading text-base font-bold">{CONTACT_INFO.instagramHandle}</span>
            </span>
          </a>

          <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-coolwhite text-navy">
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/70">Address / service area</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink/75">{CONTACT_INFO.locationPlaceholder}</span>
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:col-span-7">
          <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Send an enquiry</h2>
          <p className="mt-1 text-xs text-ink/65">Your message will be handed off to WhatsApp — nothing is stored on this website.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1 block text-xs font-semibold text-ink">Your name *</label>
                <input id="c-name" {...register("name")} placeholder="Your name" className={fieldClass} />
                {errors.name && <p className="mt-1 text-[11px] text-red-700">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="c-phone" className="mb-1 block text-xs font-semibold text-ink">Phone / WhatsApp *</label>
                <input id="c-phone" type="tel" {...register("phone")} placeholder="9807821688" className={fieldClass} />
                {errors.phone && <p className="mt-1 text-[11px] text-red-700">{errors.phone.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="c-type" className="mb-1 block text-xs font-semibold text-ink">Enquiry type</label>
              <select id="c-type" {...register("enquiryType")} className={fieldClass}>
                <option>Residential / home solar</option>
                <option>Shop / commercial solar</option>
                <option>Farm / agricultural solar</option>
                <option>Bulk supply for local retailers</option>
                <option>Product availability & pricing</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-message" className="mb-1 block text-xs font-semibold text-ink">Your message *</label>
              <textarea
                id="c-message"
                rows={4}
                {...register("message")}
                placeholder="Tell us your approximate monthly bill, location, or the products and quantities you need..."
                className={fieldClass}
              />
              {errors.message && <p className="mt-1 text-[11px] text-red-700">{errors.message.message}</p>}
            </div>

            <Button type="submit" size="lg" variant="green" className="w-full">
              <MessageSquare className="h-4 w-4" /> Send Message on WhatsApp
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
