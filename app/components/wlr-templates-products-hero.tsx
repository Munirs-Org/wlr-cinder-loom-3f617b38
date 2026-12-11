import Link from "next/link";

export default function WlrTemplatesProductsHero() {
  return (
    <section
      data-analytics-section="hero"
      aria-labelledby="wlr-templates-products-hero-heading"
      className="wlr-bg-editorial-rules relative flex w-full flex-col justify-end bg-[#f0efe9]"
      style={{
        minHeight: "calc(100svh - var(--site-header-height, 64px))",
        backgroundImage:
          "linear-gradient(180deg, #e7e5dd 0%, #dcd9cf 42%, #cfcbbf 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-8">
            <div className="rounded-xl border border-[#e0ded6] bg-[#fafaf7] p-6 shadow-none md:p-10">
              <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[#141412]/70">
                Cinder &amp; Loom
              </p>
              <h1
                id="wlr-templates-products-hero-heading"
                className="font-newsreader mt-3 text-balance text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.98] text-[#141412]"
              >
                Acid-Wash T-Shirts
              </h1>
              <p className="font-plex-sans mt-4 max-w-[48ch] text-base font-normal leading-relaxed text-[#141412]/80">
                Shop acid-wash tees and explore heavyweight graphics, oversized
                fits, hoodies, and denim across the collection.
              </p>
              <div className="mt-6">
                <Link
                  href="/shop"
                  data-track-label="hero_shop_collection"
                  className="inline-flex items-center justify-center rounded-lg bg-[#e0223c] px-6 py-3 font-plex-sans text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7]"
                >
                  Shop the Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
