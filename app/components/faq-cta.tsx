import Link from "next/link";

export default function FaqCta() {
  return (
    <section
      id="faq-next-step"
      aria-labelledby="faq-next-step-heading"
      data-analytics-section="faq-cta"
      className="wlr-bg-editorial-rules bg-[var(--primary)] text-[var(--primary-foreground)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-8">
          <div>
            <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-[var(--primary-foreground)]/80">
              Cinder &amp; Loom
            </p>
            <h2
              id="faq-next-step-heading"
              className="mt-2 font-newsreader text-[clamp(1.875rem,3vw,2.75rem)] font-normal leading-tight text-[var(--primary-foreground)]"
            >
              Ready to shop?
            </h2>
            <p className="mt-3 max-w-prose font-plex-sans text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Browse the collection or ask us about fit, washes, or checkout.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <Link
              href="/shop"
              data-track-label="faq_cta_shop"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 font-plex-sans text-sm font-medium text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Shop the Collection
            </Link>
            <Link
              href="/contact"
              data-track-label="faq_cta_contact"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 font-plex-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact the Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
