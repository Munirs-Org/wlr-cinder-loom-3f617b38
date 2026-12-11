import Link from "next/link";

const rows: Array<{ label: string; detail: string }> = [
  {
    label: "Fabric weight",
    detail: "Check the product listing for a published weight.",
  },
  {
    label: "Cut",
    detail:
      "For an oversized tee, compare chest width and body length with a tee you own.",
  },
  {
    label: "Closure",
    detail: "A pullover has no front zip; a zip hoodie opens at the front.",
  },
  {
    label: "Wash",
    detail: "Compare product photos for the finish.",
  },
  {
    label: "Measurements",
    detail: "Use the size guide where provided.",
  },
];

export default function TeesAndHoodiesRuledFitGuide() {
  return (
    <section
      id="compare-construction"
      aria-labelledby="compare-construction-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-10">
          <div>
            <p className="font-plex-sans text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-foreground)]">
              Fit Guide
            </p>
            <h2
              id="compare-construction-heading"
              className="mt-3 font-newsreader text-4xl font-normal leading-tight text-[var(--color-foreground)] md:text-5xl"
            >
              Compare Weight, Cut &amp; Closure
            </h2>
            <p className="mt-4 max-w-[45ch] font-plex-sans text-base leading-relaxed text-[var(--color-foreground)]/80">
              Check how a piece fits and layers before choosing your size.
            </p>
            <Link
              href="/fit-and-order-help"
              data-track-label="fit_guide_fit_and_order_help"
              className="mt-6 inline-flex items-center gap-2 font-plex-sans text-sm font-medium text-[var(--color-primary)] underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              Fit &amp; Order Help
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                A guide to comparing fabric weight, cut, closure, wash, and
                measurements before ordering.
              </caption>
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th
                    scope="col"
                    className="py-3 pr-6 font-plex-sans text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-foreground)]/70"
                  >
                    What to check
                  </th>
                  <th
                    scope="col"
                    className="py-3 font-plex-sans text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-foreground)]/70"
                  >
                    How to compare
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-[var(--color-border)] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="py-5 pr-6 align-top font-plex-sans text-sm font-semibold text-[var(--color-foreground)]"
                    >
                      {row.label}
                    </th>
                    <td className="py-5 align-top font-plex-sans text-base leading-relaxed text-[var(--color-foreground)]/80">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
