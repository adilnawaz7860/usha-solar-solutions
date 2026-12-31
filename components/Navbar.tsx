"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sun, Phone, Menu, X } from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { WhatsappIcon } from "@/components/SocialIcons";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/dealers", label: "For Retailers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = whatsappLink("Hello Usha Solar Solutions, I would like to enquire about solar systems.");

  return (
    <header className="sticky top-0 z-40 border-b border-navy/20 bg-navy text-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sun text-navy shadow-sm">
            <Sun className="h-6 w-6 animate-solar-spin" aria-hidden="true" />
          </span>
          <span className="font-heading text-base font-extrabold leading-tight tracking-tight sm:text-lg">
            USHA <span className="text-sun">SOLAR</span> SOLUTIONS
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-sun focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun rounded"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-sun" aria-hidden="true" />
            {CONTACT_INFO.phone}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-leaf px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-leaf/90"
          >
            <WhatsappIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="rounded-lg border border-white/20 p-2 text-white"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "border-t border-white/10 bg-navy px-4 pb-5 pt-3 md:hidden",
          isOpen ? "block" : "hidden"
        )}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="border-b border-white/10 py-3 text-base font-medium text-white/90 hover:text-sun"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/20 py-2.5 text-xs font-semibold"
          >
            <Phone className="h-4 w-4 text-sun" /> Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-leaf py-2.5 text-xs font-semibold text-white"
          >
            <WhatsappIcon className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
