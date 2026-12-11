"use client";

import Link from "next/link";

export default function ShopHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-[clamp(24px,4vw,64px)] md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] md:items-center">
          <div className="min-w-0">
            <p className="font-plex-sans mb-4 text-xs font-semibold uppercase tracking-widest text-[#e0223c]">
              Cinder &amp; Loom
            </p>
            <h1 className="font-newsreader text-balance text-[clamp(2rem,4.7vw,4.25rem)] font-medium leading-[0.98] tracking-tight text-[#141412]">
              Streetwear Shop: Shop the Collection
            </h1>
            <p className="font-plex-sans mt-5 max-w-[39ch] text-base leading-relaxed text-[#141412]/80 md:text-lg">
              Heavyweight tees, pullover and zip hoodies, and denim jackets and
              overshirts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/shop#browse-collection"
                data-track-label="hero_shop_collection"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7] focus-visible:outline-none"
              >
                Shop the Collection
              </Link>
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("wlr:cart-open"));
                }}
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#e0ded6] bg-[#ffffff] px-6 py-3 text-sm font-semibold text-[#141412] transition-colors hover:border-[#141412] focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7] focus-visible:outline-none"
              >
                View Cart
              </button>
            </div>
          </div>
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[14px] border border-[#e0ded6] bg-[#f0efe9]">
              <img
                src="/assets/images/shop__hero__background.jpg"
                alt="Heather tee, charcoal zip hoodie, and washed denim jacket layered on concrete"
                width={1200}
                height={900}
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
