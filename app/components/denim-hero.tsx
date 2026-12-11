import Link from "next/link";

export default function DenimHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10">
          <div className="min-w-0">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-foreground/70">
              Cinder &amp; Loom
            </p>
            <h1 className="mt-4 font-newsreader font-normal text-[clamp(2.5rem,4.6vw,5rem)] leading-[0.98] tracking-tight text-foreground">
              Denim Jackets and Overshirts
            </h1>
            <p className="mt-5 max-w-[46ch] font-plex-sans text-base leading-relaxed text-foreground/80">
              Shop selvedge and washed denim jackets, plus overshirts made for
              layering.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-plex-sans text-sm font-semibold text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Shop the Collection
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-surface-alt lg:aspect-auto lg:h-full lg:max-h-[calc(100svh-var(--site-header-height)-clamp(80px,7.5vw,160px))]">
              <img
                src="/assets/images/denim__hero__background.jpg"
                alt="Washed denim jacket layered over a hoodie and tee on matte concrete."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
