import React from "react";
import { Phone } from "lucide-react";
import { CONTACT_INFO, whatsappLink } from "@/data/config";
import { WhatsappIcon } from "@/components/SocialIcons";

export default function StickyContactBar() {
  const whatsappUrl = whatsappLink("Hello Usha Solar Solutions, I have an enquiry regarding solar systems.");

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-white/15 bg-navy/95 p-2.5 shadow-lg backdrop-blur md:hidden">
      <a
        href={`tel:${CONTACT_INFO.phone}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/25 py-2.5 text-xs font-bold text-white"
      >
        <Phone className="h-4 w-4 text-sun" aria-hidden="true" /> Call Now
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-leaf py-2.5 text-xs font-bold text-white"
      >
        <WhatsappIcon className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
