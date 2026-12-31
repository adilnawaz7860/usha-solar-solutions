"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MessageSquare, ShieldCheck } from "lucide-react";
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
  "w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-medium text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500";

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
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
            Instant WhatsApp Enquiry
          </span>
          <DialogTitle>
            {productName ? `Enquire about this product` : "Get a Quick Quote"}
          </DialogTitle>
          <DialogDescription>
            {productName ? productName : "Share your requirements and we will reply on WhatsApp."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="enq-name" className="mb-1 block text-xs font-semibold text-slate-300">
              Your full name *
            </label>
            <input id="enq-name" {...register("name")} placeholder="e.g. Amit Kumar" className={fieldClass} />
            {errors.name && <p className="mt-1 text-[11px] text-amber-400">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-phone" className="mb-1 block text-xs font-semibold text-slate-300">
                Phone / WhatsApp *
              </label>
              <input id="enq-phone" type="tel" {...register("phone")} placeholder="9807821688" className={fieldClass} />
              {errors.phone && <p className="mt-1 text-[11px] text-amber-400">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="enq-city" className="mb-1 block text-xs font-semibold text-slate-300">
                City *
              </label>
              <input id="enq-city" {...register("city")} placeholder="e.g. Lucknow" className={fieldClass} />
              {errors.city && <p className="mt-1 text-[11px] text-amber-400">{errors.city.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="enq-notes" className="mb-1 block text-xs font-semibold text-slate-300">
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

          <Button type="submit" className="w-full">
            <MessageSquare className="h-4 w-4" />
            Send Enquiry on WhatsApp
          </Button>
        </form>

        <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-[11px] text-slate-400">
          <span className="flex items-center gap-1 font-semibold text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> Direct to {CONTACT_INFO.vendorName}
          </span>
          <span>{CONTACT_INFO.phone}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
