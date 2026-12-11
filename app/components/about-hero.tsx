import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background text-foreground"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-foreground/70">
              Los Angeles, CA
            </p>
            <h1 className="mt-4 font-newsreader font-normal leading-[0.98] tracking-tight text-[clamp(2.5rem,5.5vw,5rem)]">
              About Cinder &amp; Loom
            </h1>
            <p className="mt-5 max-w-[42ch] font-plex-sans text-lg leading-relaxed text-foreground/80">
              An online streetwear store for heavyweight tees, hoodies, and
              denim layers.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-plex-sans text-sm font-medium text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Shop the collection
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative mx-auto aspect-[4/3] w-full max-h-[calc(100svh-var(--site-header-height)-clamp(80px,7.5vw,160px))] overflow-hidden rounded-[14px] border border-[var(--border)] bg-surface-alt">
              <img
                src="/assets/images/about__hero__background.jpg"
                alt="Acid-wash tee, pullover hoodie, and folded denim jacket arranged on concrete"
                width={1200}
                height={900}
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
