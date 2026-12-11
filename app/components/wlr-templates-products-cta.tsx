import Link from "next/link";

export default function WlrTemplatesProductsCta() {
  return (
    <section
      data-analytics-section="cta"
      aria-labelledby="next-layer-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="next-layer-heading"
            className="font-newsreader text-3xl font-medium leading-tight"
          >
            Find Your Next Layer
          </h2>
          <p className="font-plex-sans max-w-xl text-base font-normal">
            Explore pullover and zip hoodies, denim jackets, and denim
            overshirts.
          </p>
          <Link
            href="/shop"
            data-track-label="cta_shop_all_apparel"
            className="mt-2 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-plex-sans text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Shop All Apparel
          </Link>
        </div>
      </div>
    </section>
  );
}
