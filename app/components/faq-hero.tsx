import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FaqHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-12 gap-6 max-md:[&>*]:col-span-1 [&>*]:col-span-9">
          <div className="col-span-12 md:col-span-9">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-foreground/70">
              Cinder &amp; Loom
            </p>
            <h1 className="mt-4 font-newsreader text-[clamp(2.75rem,7vw,6rem)] font-normal leading-none tracking-tight text-foreground">
              Streetwear FAQ
            </h1>
            <p className="mt-6 max-w-[60ch] font-plex-sans text-base font-normal leading-relaxed text-foreground/80 md:text-lg">
              Get answers about fit, washes, layering, and checkout before you
              shop.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 font-plex-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Shop the Collection
              </Link>
              <Link
                href="/fit-and-order-help"
                data-track-label="hero_fit_and_order_help"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] px-2 py-3 font-plex-sans text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                Fit &amp; Order Help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
