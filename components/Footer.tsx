import React from "react";
import Link from "next/link";
import { Phone, MapPin, Sun } from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { BRAND_SLOTS } from "@/data/services";
import { InstagramIcon, WhatsappIcon } from "@/components/SocialIcons";

export default function Footer() {
  const whatsappUrl = whatsappLink("Hello Usha Solar Solutions, I would like to know more about your solar products.");

  return (
    <footer className="border-t border-navy/20 bg-navy pb-20 pt-12 text-white/85 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sun text-navy">
                <Sun className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-base font-extrabold text-white">
                USHA <span className="text-sun">SOLAR</span> SOLUTIONS
              </span>
            </div>
            <p className="text-xs leading-relaxed text-white/65">
              Solar panels and equipment for homes, shops, farms, and local retail partners.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Usha Solar Solutions on Instagram"
                className="rounded-lg border border-white/15 p-2 text-sun transition-colors hover:bg-white/10"
              >
                <InstagramIcon />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Usha Solar Solutions"
                className="rounded-lg border border-white/15 p-2 text-white transition-colors hover:bg-white/10"
              >
                <WhatsappIcon />
              </a>
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                aria-label="Call Usha Solar Solutions"
                className="rounded-lg border border-white/15 p-2 text-sun transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Pages</h2>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-sun">Home</Link></li>
              <li><Link href="/products" className="hover:text-sun">Products & Equipment</Link></li>
              <li><Link href="/dealers" className="hover:text-sun">For Local Retailers</Link></li>
              <li><Link href="/contact" className="hover:text-sun">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Brands Stocked</h2>
            <p className="mb-2 text-[11px] text-white/70">Panels, inverters and batteries</p>
            <div className="flex flex-wrap gap-1.5">
              {BRAND_SLOTS.map((b) => (
                <span key={b.name} className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[11px] text-white/75">
                  {b.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">Contact</h2>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="font-semibold text-white hover:text-sun">
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <InstagramIcon className="h-4 w-4 shrink-0 text-sun" />
                <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sun">
                  {CONTACT_INFO.instagramHandle}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden="true" />
                <span className="text-white/65">{CONTACT_INFO.locationPlaceholder}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-[11px] text-white/70">
          <p>© 2026 {CONTACT_INFO.vendorName}. All rights reserved. Estimator figures are indicative placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
