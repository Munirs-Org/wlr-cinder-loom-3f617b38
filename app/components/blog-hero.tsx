import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="font-plex-sans mb-6 text-xs font-medium uppercase tracking-widest text-foreground/70">
              Cinder &amp; Loom Journal
            </p>
            <h1 className="font-newsreader max-w-[12ch] text-balance text-[clamp(3rem,6vw,6.5rem)] font-normal leading-[0.92] text-foreground">
              Streetwear Blog
            </h1>
            <p className="font-plex-sans mt-6 max-w-[38ch] text-base leading-relaxed text-foreground/80">
              Fit, wash, and construction notes for heavyweight tees, hoodies,
              and denim layers.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Shop the Collection
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)]">
              <img
                src="/assets/images/home__hero__background.jpg"
                alt="A heavyweight tee, pullover hoodie, and washed denim jacket layered on concrete."
                width={1200}
                height={900}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
