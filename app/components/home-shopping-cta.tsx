import Link from "next/link";

export default function HomeShoppingCta() {
  return (
    <section
      id="find-your-next-layer"
      data-analytics-section="cta"
      aria-labelledby="find-your-next-layer-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2
              id="find-your-next-layer-heading"
              className="font-newsreader font-normal text-4xl md:text-5xl leading-tight"
            >
              Find Your Next Layer
            </h2>
            <p className="mt-3 font-plex-sans font-normal text-base leading-relaxed text-[var(--primary-foreground)]/90 max-w-prose">
              Browse the collection or get help choosing a fit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              data-track-label="cta_shop_the_collection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-plex-sans font-semibold text-sm text-[var(--primary)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Shop the Collection
            </Link>
            <Link
              href="/fit-and-order-help"
              data-track-label="cta_get_fit_help"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 font-plex-sans font-semibold text-sm text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Get Fit Help
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
