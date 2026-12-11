import Link from "next/link";

export default function ShopOrderHelpCta() {
  return (
    <section
      id="order-help"
      data-analytics-section="order-help"
      className="w-full bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 border-t border-[var(--color-border)] pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
          <div className="max-w-2xl">
            <h2 className="font-newsreader font-medium text-[clamp(2rem,3vw,3rem)] leading-tight text-[var(--color-foreground)]">
              Questions Before You Order?
            </h2>
            <p className="mt-3 font-plex-sans text-base leading-relaxed text-[var(--color-foreground)]">
              Find fit and ordering help, or send us a question.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/fit-and-order-help"
              data-track-label="order_help_get_fit_and_order_help"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-6 py-3 font-plex-sans text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              Get Fit &amp; Order Help
            </Link>
            <Link
              href="/contact"
              data-track-label="order_help_contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 font-plex-sans text-sm font-semibold text-[var(--color-foreground)] transition-colors hover:border-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
