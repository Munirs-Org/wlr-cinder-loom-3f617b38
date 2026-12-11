import Link from "next/link";

const clothRows = [
  {
    term: "Fit",
    description:
      "Oversized tees give you room to layer. Check the shoulder drop and body length before you size up.",
    href: "/products/oversized-hoodies",
    linkLabel: "Shop oversized fits",
  },
  {
    term: "Wash",
    description:
      "Explore acid-wash tops and washed denim. Each wash lands a little differently, so compare finishes side by side.",
    href: "/products/acid-wash-t-shirts",
    linkLabel: "Shop acid wash",
  },
  {
    term: "Construction",
    description:
      "Look for selvedge options in the denim range. Selvedge edges signal a tighter, more durable weave.",
    href: "/products/washed-denim-jackets",
    linkLabel: "Shop denim",
  },
];

export default function HomeRuledClothGuide() {
  return (
    <section
      id="cloth-guide"
      aria-labelledby="cloth-guide-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:items-start md:gap-8">
          {/* Heading first in DOM; sits right at desktop */}
          <div className="md:order-2 md:pl-8 md:border-l md:border-[var(--color-border)]">
            <p className="font-plex-sans font-semibold text-xs uppercase tracking-widest text-[var(--color-primary)]">
              The Cloth
            </p>
            <h2
              id="cloth-guide-heading"
              className="font-newsreader font-normal text-4xl md:text-5xl leading-tight text-[var(--color-foreground)] mt-3 text-balance"
            >
              A Closer Look at the Cloth
            </h2>
            <p className="font-plex-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80 mt-4 max-w-[45ch]">
              Three quick reads before you add a layer to the cart. Fit, wash,
              and construction tell you more than any product photo can.
            </p>
          </div>

          {/* Ruled definition list */}
          <div className="md:order-1">
            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {clothRows.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <span className="font-plex-sans font-semibold text-base text-[var(--color-foreground)]">
                      {row.term}
                    </span>
                  </dt>
                  <dd className="min-w-0">
                    <p className="font-plex-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
                      {row.description}
                    </p>
                    <Link
                      href={row.href}
                      data-track-action="service_click"
                      data-track-label={`service_${row.href.split("/").pop()}`}
                      className="relative z-10 mt-2 inline-flex items-center gap-1.5 font-plex-sans font-semibold text-sm text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      {row.linkLabel}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
