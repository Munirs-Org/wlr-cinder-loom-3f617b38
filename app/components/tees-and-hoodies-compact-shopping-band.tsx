import Link from "next/link";

export default function TeesAndHoodiesCompactShoppingBand() {
  return (
    <section
      id="shop-collection"
      data-analytics-section="shop-collection"
      className="w-full bg-[var(--neutral-dark)] text-[var(--neutral-dark-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.75vw,80px)]">
        <div className="grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2 className="font-newsreader font-normal text-4xl md:text-5xl leading-tight text-[var(--neutral-dark-foreground)]">
              Shop Tees &amp; Hoodies
            </h2>
            <p className="mt-3 font-plex-sans font-normal text-base leading-relaxed text-[var(--neutral-dark-foreground)]/80 max-w-[60ch]">
              Find a graphic tee, a washed finish, or a hoodie to wear over it.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              data-track-label="band_shop_the_collection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 font-plex-sans font-medium text-base text-[var(--primary-foreground)] transition-transform duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--neutral-dark)]"
            >
              Shop the Collection
            </Link>
            <Link
              href="/contact"
              data-track-label="band_contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--neutral-dark-foreground)]/40 px-6 py-3 font-plex-sans font-medium text-base text-[var(--neutral-dark-foreground)] transition-opacity duration-200 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[var(--neutral-dark-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--neutral-dark)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
