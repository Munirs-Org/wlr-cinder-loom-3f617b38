import Link from "next/link";

export default function FitAndOrderHelpCollectionNextStep() {
  return (
    <section
      id="back-to-the-collection"
      aria-labelledby="fit-and-order-help-next-step-heading"
      className="w-full bg-[var(--primary)] py-[clamp(40px,3.75vw,80px)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="min-w-0">
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--primary-foreground)]/80">
              Next Step
            </p>
            <h2
              id="fit-and-order-help-next-step-heading"
              className="mt-3 font-newsreader text-3xl font-medium leading-tight md:text-4xl"
            >
              Find Your Next Layer
            </h2>
            <p className="mt-4 max-w-xl font-plex-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Shop tees, hoodies, and denim, or ask us about fit or an order.
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-4">
            <Link
              href="/shop"
              data-track-label="fit_and_order_help_shop_the_collection"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 font-plex-sans text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Shop the Collection
            </Link>
            <Link
              href="/contact"
              data-track-label="fit_and_order_help_contact_us"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-white/70 px-6 py-3 font-plex-sans text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
