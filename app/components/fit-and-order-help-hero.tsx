import Link from "next/link";

export default function FitAndOrderHelpHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-foreground">
              Cinder &amp; Loom
            </p>
            <span
              aria-hidden="true"
              className="mt-4 block h-[3px] w-12 bg-primary"
            />
            <h1 className="mt-6 font-newsreader font-medium text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.98] tracking-tight text-balance text-foreground">
              Streetwear Fit &amp; Order Help
            </h1>
            <p className="mt-6 max-w-[36ch] font-plex-sans text-base font-normal leading-relaxed text-foreground md:text-lg">
              Compare measurements, plan your layers, and check your size
              before you order.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-primary px-6 py-3 font-plex-sans text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Shop the Collection
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-[14px] border border-border bg-surface-alt">
              <img
                src="/assets/images/home__hero__background.jpg"
                alt="A heavyweight tee, hoodie, and washed denim jacket layered on matte concrete"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                width={1200}
                height={1500}
                className="h-full max-h-[calc(100svh-var(--site-header-height,72px)-clamp(80px,7.5vw,160px))] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
