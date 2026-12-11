import Link from "next/link";

export default function TeesAndHoodiesHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex min-w-0 flex-col items-center text-center">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-[0.14em] text-foreground/70">
              Tees &amp; Hoodies
            </p>
            <h1 className="mt-4 font-newsreader font-normal text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[0.98] tracking-tight text-balance text-foreground">
              Heavyweight Streetwear Tees
            </h1>
            <p className="mt-5 max-w-[46ch] font-plex-sans text-base leading-relaxed text-pretty text-foreground/80 md:text-lg">
              Start with a graphic or acid-wash tee, then layer on a pullover,
              zip hoodie, or denim jacket.
            </p>
            <Link
              href="/shop"
              data-track-label="hero_shop_the_collection"
              className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--primary)] px-7 font-plex-sans text-sm font-medium text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Shop the Collection
            </Link>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-[4/3] w-full max-h-[calc(100svh-clamp(40px,3.75vw,80px)*2-6rem)] overflow-hidden rounded-[14px] border border-[var(--border)] bg-surface">
              <img
                src="/assets/images/tees-and-hoodies__hero__background.jpg"
                alt="A heavyweight tee, hoodie, and denim layer arranged on concrete"
                loading="eager"
                decoding="sync"
                width={1200}
                height={900}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
