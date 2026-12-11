import Link from "next/link";

const rows = [
  {
    id: "weight",
    topic: "Weight",
    note: "Compare listed fabric weights in the same unit when available.",
  },
  {
    id: "wash",
    topic: "Wash",
    note: "Look at the full garment and its detail photos to see where the finish varies. Follow the care label.",
  },
  {
    id: "construction",
    topic: "Construction",
    note: "Check stitching at cuffs and seams, and look at button placement before choosing a denim layer.",
  },
];

export default function BlogRuledComparison() {
  return (
    <section
      id="compare-streetwear"
      aria-labelledby="compare-streetwear-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-[var(--color-primary)]">
              Buying Notes
            </p>
            <h2
              id="compare-streetwear-heading"
              className="font-newsreader mt-3 text-balance text-[clamp(2rem,3.5vw,3.75rem)] font-normal leading-tight text-[var(--color-foreground)]"
            >
              How to Compare Streetwear Quality
            </h2>
            <p className="font-plex-sans mt-4 max-w-prose text-base leading-relaxed text-[var(--color-foreground)]/80">
              Use these checks when comparing heavyweight cotton, acid washes,
              and denim layers.
            </p>
            <Link
              href="/fit-and-order-help"
              data-track-label="blog_fit_and_order_help"
              className="font-plex-sans mt-6 inline-flex items-center gap-2 text-base font-medium text-[var(--color-foreground)] underline decoration-[var(--color-primary)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              See Fit and Order Help
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <ul className="min-w-0 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
            {rows.map((row) => (
              <li key={row.id} className="min-w-0 py-6 first:pt-0 last:pb-0">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  <div className="min-w-0">
                    <h3
                      id={row.id}
                      className="font-newsreader text-xl font-medium text-[var(--color-foreground)]"
                    >
                      {row.topic}
                    </h3>
                    <p className="font-plex-sans mt-1.5 max-w-prose text-base leading-relaxed text-[var(--color-foreground)]/75">
                      {row.note}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
