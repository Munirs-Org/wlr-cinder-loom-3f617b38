"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const product = {
  title: "Acid-Wash T-Shirts",
  description:
    "Heavyweight cotton tees finished with a hand-treated acid wash, so every shirt carries its own faded pattern. Cut oversized with a boxy drape, ribbed collar, and garment-dyed seams that hold their shape wash after wash.",
  category: "Acid Wash",
};

const details: { label: string; value: string }[] = [
  { label: "Fabric", value: "Heavyweight 100% cotton jersey" },
  { label: "Fit", value: "Oversized, boxy drape" },
  { label: "Finish", value: "Hand-treated acid wash" },
  { label: "Care", value: "Machine wash cold, dry flat" },
];

export default function WlrTemplatesProductsProductShopping() {
  return (
    <section
      id="product-shopping"
      aria-labelledby="product-shopping-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Product information cell */}
          <div className="min-w-0">
            <div className="flex flex-wrap min-w-0 gap-2">
              <span className="inline-flex max-w-full truncate items-center rounded-full border border-border bg-background px-3 py-1 font-plex-sans text-xs font-semibold uppercase tracking-widest text-foreground">
                {product.category}
              </span>
            </div>
            <h2
              id="product-shopping-heading"
              className="mt-3 font-newsreader text-3xl font-medium leading-tight text-foreground"
            >
              {product.title}
            </h2>
            <p className="mt-4 max-w-[65ch] font-plex-sans text-base font-normal text-foreground/80">
              {product.description}
            </p>

            <dl className="mt-8 border-t border-border">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-4 border-b border-border py-3"
                >
                  <dt className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-foreground/60">
                    {d.label}
                  </dt>
                  <dd className="font-plex-sans text-base font-normal text-foreground">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Ruled purchase panel */}
          <aside
            aria-label="Purchase options"
            className="min-w-0 self-start rounded-xl border border-border bg-background p-6"
          >
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-foreground/60">
              Product Details
            </p>
            <p className="mt-2 font-plex-sans text-base font-normal text-foreground/80">
              Choose from the available options before adding to your cart.
            </p>

            <div className="mt-6 border-t border-border pt-6">
              <p className="font-plex-sans text-sm font-normal text-foreground/70">
                Online checkout for this piece is being finalized. Browse the
                full collection to see every tee, hoodie, and denim layer
                currently available.
              </p>
              <Link
                href="/shop"
                data-track-action="service_click"
                data-track-label="service_shop"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-plex-sans text-sm font-semibold whitespace-nowrap text-primary-foreground transition-transform hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Shop the Collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <p className="font-plex-sans text-sm font-normal text-foreground/70">
                Questions about sizing or wash variation?{" "}
                <Link
                  href="/contact"
                  className="font-medium text-primary underline underline-offset-4 hover:opacity-90"
                >
                  Contact our team
                </Link>{" "}
                in Los Angeles, CA.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
