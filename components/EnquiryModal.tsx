"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageSquare, Phone, Sun } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CONTACT_INFO, whatsappLink } from "@/data/config";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(8, "Please enter a valid phone number"),
  city: z.string().trim().min(2, "Please enter your city"),
  notes: z.string().trim().max(500).optional(),
});

type EnquiryFormValues = z.infer<typeof schema>;

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

const fieldClass =
  "w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-xs font-medium text-fg placeholder:text-muted/70 focus:border-sun focus:bg-surface focus:outline-none focus:ring-2 focus:ring-sun/25";

export default function EnquiryModal({ isOpen, onClose, productName }: EnquiryModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", city: "", notes: "" },
  });

  const onSubmit = (values: EnquiryFormValues) => {
    const text = [
      "Hello Usha Solar Solutions,",
      "",
      "I am submitting an enquiry from your website.",
      productName ? `Product: ${productName}` : "General solar enquiry",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `City: ${values.city}`,
      values.notes ? `Requirements: ${values.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sun/30 bg-sun/15 px-3 py-1 text-xs font-semibold text-fg">
            <Sun className="h-3.5 w-3.5" aria-hidden="true" /> Instant WhatsApp Enquiry
          </span>
          <DialogTitle>
            {productName ? "Enquire about this product" : "Get a Quick Quote"}
          </DialogTitle>
          <DialogDescription>
            {productName
              ? productName
              : "Share your requirements and we will reply on WhatsApp."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="enq-name" className="mb-1 block text-xs font-semibold text-fg">
              Your full name *
            </label>
            <input id="enq-name" {...register("name")} placeholder="e.g. Amit Kumar" className={fieldClass} />
            {errors.name && <p className="mt-1 text-[11px] font-medium text-red-700">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-phone" className="mb-1 block text-xs font-semibold text-fg">
                Phone / WhatsApp *
              </label>
              <input id="enq-phone" type="tel" {...register("phone")} placeholder="9807821688" className={fieldClass} />
              {errors.phone && <p className="mt-1 text-[11px] font-medium text-red-700">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="enq-city" className="mb-1 block text-xs font-semibold text-fg">
                City *
              </label>
              <input id="enq-city" {...register("city")} placeholder="e.g. Lucknow" className={fieldClass} />
              {errors.city && <p className="mt-1 text-[11px] font-medium text-red-700">{errors.city.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="enq-notes" className="mb-1 block text-xs font-semibold text-fg">
              Requirements / monthly electricity bill
            </label>
            <textarea
              id="enq-notes"
              rows={3}
              {...register("notes")}
              placeholder="Mention approximate bill, roof type, or quantity..."
              className={fieldClass}
            />
          </div>

          <Button type="submit" variant="green" size="lg" className="w-full">
            <MessageSquare className="h-4 w-4" /> Send Enquiry on WhatsApp
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-subtle px-4 py-3 text-[11px] text-muted">
          <span className="flex items-center gap-1.5 font-semibold text-leaf dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> Direct to {CONTACT_INFO.vendorName}
          </span>
          <a href={`tel:${CONTACT_INFO.phone}`} className="inline-flex items-center gap-1 font-semibold text-fg hover:text-sun hover:underline">
            <Phone className="h-3.5 w-3.5" /> {CONTACT_INFO.phone}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
