import Link from "next/link";

export default function DenimShopCta() {
  return (
    <section
      data-analytics-section="denim-shop-cta"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.75vw,80px)]">
        <div className="grid grid-cols-1 gap-6 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <h2 className="font-newsreader font-normal text-[clamp(2rem,3.5vw,3.5rem)] leading-tight">
              Shop Denim Layers
            </h2>
            <p className="mt-3 font-plex-sans font-normal text-base leading-relaxed max-w-[60ch]">
              Find a denim jacket or overshirt to wear over your favorite tee.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link
              href="/shop"
              data-track-label="denim_cta_shop_collection"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-plex-sans font-medium text-base text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Shop the Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
