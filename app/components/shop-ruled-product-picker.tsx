"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Category = "Tees" | "Hoodies" | "Denim";

type Variant = {
  label: string;
  available: boolean;
};

type Product = {
  slug: string;
  title: string;
  category: Category;
  price: number;
  spec: string;
  variants: Variant[];
};

const PRODUCTS: Product[] = [
  {
    slug: "acid-wash-t-shirts",
    title: "Acid Wash T Shirts",
    category: "Tees",
    price: 48,
    spec: "Heavyweight cotton, marbled wash",
    variants: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: false },
    ],
  },
  {
    slug: "heavyweight-graphic-tees",
    title: "Heavyweight Graphic Tees",
    category: "Tees",
    price: 42,
    spec: "Oversized cut, screen-printed graphic",
    variants: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
  },
  {
    slug: "oversized-hoodies",
    title: "Oversized Hoodies",
    category: "Hoodies",
    price: 88,
    spec: "Pullover, brushed fleece interior",
    variants: [
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
  },
  {
    slug: "zip-up-fleece-hoodies",
    title: "Zip Up Fleece Hoodies",
    category: "Hoodies",
    price: 94,
    spec: "Full-zip, heavyweight fleece",
    variants: [
      { label: "M", available: true },
      { label: "L", available: false },
      { label: "XL", available: true },
    ],
  },
  {
    slug: "washed-denim-jackets",
    title: "Washed Denim Jackets",
    category: "Denim",
    price: 148,
    spec: "Selvedge denim, stone wash",
    variants: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
    ],
  },
  {
    slug: "denim-overshirts",
    title: "Denim Overshirts",
    category: "Denim",
    price: 132,
    spec: "Layered fit, washed indigo",
    variants: [
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: false },
    ],
  },
];

const CATEGORIES: Category[] = ["Tees", "Hoodies", "Denim"];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

export default function ShopRuledProductPicker() {
  const [category, setCategory] = useState<Category>("Tees");
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visible = useMemo(() => PRODUCTS.filter((p) => p.category === category), [category]);

  const chooseVariant = (slug: string, label: string) => {
    setSelected((prev) => ({ ...prev, [slug]: label }));
    setError(null);
  };

  const addToCart = (product: Product) => {
    const variant = selected[product.slug];
    if (!variant) return;
    setPending(product.slug);
    setError(null);
    try {
      window.dispatchEvent(
        new CustomEvent("wlr:cart-add", {
          detail: {
            slug: product.slug,
            title: `${product.title} (${variant})`,
            price: product.price,
            currency: "USD",
            quantity: 1,
          },
        })
      );
    } catch {
      setError(`Could not add ${product.title} to the cart. Please try again.`);
    } finally {
      setPending(null);
    }
  };

  return (
    <section
      id="compare-and-shop"
      aria-labelledby="compare-and-shop-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)] text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)] md:gap-12">
          {/* Ruled product rows (left on desktop) */}
          <div>
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`rounded-[8px] border px-4 py-2 font-plex-sans text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none ${ category === c ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]" : "border-[var(--border)] bg-surface text-[var(--primary-foreground)] hover:border-[var(--primary)]" }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <p aria-live="polite" className="mt-4 font-plex-sans text-sm text-foreground/70 tabular-nums">
              {visible.length} {visible.length === 1 ? "style" : "styles"} in {category}
            </p>

            {error ? (
              <p role="alert" className="mt-4 font-plex-sans text-sm text-[var(--primary)]">
                {error}
              </p>
            ) : null}

            <ul className="mt-2 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {visible.map((product) => {
                const chosen = selected[product.slug] ?? "";
                const chosenVariant = product.variants.find((v) => v.label === chosen);
                const sellable = Boolean(chosenVariant?.available);
                const isPending = pending === product.slug;
                return (
                  <li key={product.slug} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="min-w-0 font-newsreader text-xl font-medium leading-snug">
                        {product.title}
                      </h3>
                      <p className="font-plex-sans text-sm font-semibold tabular-nums">
                        {money(product.price)}
                      </p>
                    </div>
                    <p className="mt-1 font-plex-sans text-sm leading-relaxed text-foreground/70">
                      {product.spec}
                    </p>

                    <div className="mt-4 flex flex-wrap items-end gap-4">
                      <div className="min-w-0">
                        <label
                          htmlFor={`variant-${product.slug}`}
                          className="mb-1.5 block font-plex-sans text-xs font-semibold uppercase tracking-widest"
                        >
                          Size
                        </label>
                        <select
                          id={`variant-${product.slug}`}
                          value={chosen}
                          onChange={(e) => chooseVariant(product.slug, e.target.value)}
                          className="rounded-[6px] border border-[var(--border)] bg-surface px-3 py-2 font-plex-sans text-sm text-foreground focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
                        >
                          <option value="">Select a size</option>
                          {product.variants.map((v) => (
                            <option key={v.label} value={v.label} disabled={!v.available}>
                              {v.label}
                              {v.available ? "" : " (unavailable)"}
                            </option>
                          ))}
                        </select>
                        {chosenVariant && !chosenVariant.available ? (
                          <p className="mt-1.5 font-plex-sans text-xs text-foreground/70">
                            Size {chosenVariant.label} is currently unavailable.
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-1 flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={!sellable || isPending}
                          aria-busy={isPending}
                          onClick={() => addToCart(product)}
                          className="min-w-[110px] flex-1 whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-4 py-2.5 font-plex-sans text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isPending ? "Adding…" : "Add to Cart"}
                        </button>
                        <Link
                          href={`/products/${product.slug}`}
                          data-track-action="service_click"
                          data-track-label={`service_${product.slug}`}
                          className="relative z-10 flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--border)] bg-background px-4 py-2.5 font-plex-sans text-sm font-medium text-foreground transition-colors hover:border-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Narrow right rail: heading + intro (first in DOM order) */}
          <div className="order-first md:order-none md:border-l md:border-[var(--border)] md:pl-12">
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
              The Catalog
            </p>
            <h2
              id="compare-and-shop-heading"
              className="mt-3 font-newsreader text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-tight"
            >
              Compare Tees, Hoodies &amp; Denim
            </h2>
            <p className="mt-4 font-plex-sans text-sm leading-relaxed text-foreground/70">
              Select a category, check available sizes, and add your chosen size to the cart.
            </p>
            <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border)] pt-6 font-plex-sans text-sm">
              <Link
                href="/tees-and-hoodies"
                className="font-medium text-foreground underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
              >
                Browse tees &amp; hoodies
              </Link>
              <Link
                href="/denim"
                className="font-medium text-foreground underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
              >
                Browse denim layers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
