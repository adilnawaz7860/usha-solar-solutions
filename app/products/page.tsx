"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageSquare, Search } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import type { ProductCategory } from "@/data/types";
import { whatsappLink } from "@/data/config";
import { Button } from "@/components/ui/button";
import EnquiryModal from "@/components/EnquiryModal";
import { Icon } from "@/components/Icon";

const ALL = "All";

export default function ProductsPage() {
  const [category, setCategory] = useState<ProductCategory | typeof ALL>(ALL);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<string | undefined>(undefined);

  const visibleProducts = PRODUCTS.filter((product) => {
    const matchesCategory = category === ALL || product.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const openEnquiry = (productName?: string) => {
    setActiveProduct(productName);
    setModalOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">Product catalog</span>
        <h1 className="font-heading text-3xl font-extrabold text-fg sm:text-5xl">
          Solar panels & equipment
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          Browse by category and open a prefilled WhatsApp enquiry for any item. Specifications are editable placeholders in <code>data/products.ts</code> — no prices or stock guarantees are listed.
        </p>
        <div className="pt-2">
          <Button onClick={() => openEnquiry()} variant="navy">
            <MessageSquare className="h-4 w-4" /> Get a Quick Quote
          </Button>
        </div>
      </header>

      {/* Filter bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-2">
          {([ALL, ...PRODUCT_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-sun text-navy shadow-sm"
                  : "bg-subtle text-muted hover:bg-line/50 hover:text-fg"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search equipment..."
            className="w-full rounded-xl border border-line bg-subtle py-2.5 pl-10 pr-4 text-xs font-medium text-fg placeholder:text-muted focus:border-sun focus:outline-none"
          />
        </div>
      </div>

      <p className="text-xs text-muted" aria-live="polite">
        Showing {visibleProducts.length} of {PRODUCTS.length} product categories.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <article
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-subtle text-navy dark:bg-sun/15 dark:text-sun">
                  <Icon name={product.icon} className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-sun/10 px-2.5 py-1 text-[11px] font-bold text-fg">
                  {product.badge}
                </span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-leaf dark:text-emerald-400">{product.category}</p>
              <h2 className="mt-1 font-heading text-base font-bold text-fg">{product.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">{product.description}</p>

              <ul className="mt-4 space-y-1.5 rounded-xl border border-line bg-subtle p-3.5">
                {product.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-[11px] font-medium text-muted">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf dark:text-emerald-400" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={whatsappLink(`Hello Usha Solar Solutions, I want to enquire about ${product.name}. Please share current pricing and availability.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf dark:text-emerald-400 hover:underline"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Direct WhatsApp
              </a>
              <Button size="sm" variant="navy" onClick={() => openEnquiry(product.name)}>
                Enquire Now
              </Button>
            </div>
          </article>
        ))}
      </div>

      {visibleProducts.length === 0 && (
        <p className="rounded-2xl border border-line bg-surface p-10 text-center text-sm text-muted">
          No products match your filter. Try another category or search term.
        </p>
      )}

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} productName={activeProduct} />
    </div>
  );
}
