import Link from "next/link";

export default function AboutCollectionCta() {
  return (
    <section
      id="shop-collection"
      data-analytics-section="about-collection-cta"
      aria-labelledby="shop-collection-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="shop-collection-heading"
            className="font-newsreader font-normal text-[clamp(2rem,4vw,3.5rem)] leading-tight"
          >
            Find your next layer
          </h2>
          <p className="font-plex-sans font-normal text-base leading-relaxed max-w-xl">
            Browse tees, hoodies, and denim, then check out online.
          </p>
          <Link
            href="/shop"
            data-track-label="about_shop_the_collection"
            className="mt-2 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-plex-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            Shop the collection
          </Link>
        </div>
      </div>
    </section>
  );
}
