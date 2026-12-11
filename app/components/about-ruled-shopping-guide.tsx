import Link from "next/link";

const notes = [
  {
    term: "Fit",
    tip: "If you plan to layer, check the cut and leave room for what goes underneath.",
  },
  {
    term: "Wash",
    tip: "Compare acid-wash tees with washed denim for different kinds of color variation.",
  },
  {
    term: "Construction",
    tip: "Look at the seams, cuffs, and closures when comparing denim layers.",
  },
];

export default function AboutRuledShoppingGuide() {
  return (
    <section
      id="shopping-notes"
      aria-labelledby="shopping-notes-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8">
          <div className="min-w-0">
            <p className="font-plex-sans font-medium text-xs uppercase tracking-widest text-[var(--color-primary)]">
              Shopping notes
            </p>
            <h2
              id="shopping-notes-heading"
              className="mt-3 font-newsreader font-normal text-[clamp(2rem,4vw,3.5rem)] leading-tight text-[var(--color-foreground)]"
            >
              What to look for
            </h2>
            <p className="mt-4 font-plex-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
              Start with how you want your layers to fit, then narrow down the
              finish and details.
            </p>
          </div>

          <div className="min-w-0">
            <dl className="border-t border-[var(--color-border)]">
              {notes.map((note) => (
                <div
                  key={note.term}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--color-border)] py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:gap-8"
                >
                  <dt className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <span className="font-newsreader text-xl text-[var(--color-foreground)]">
                      {note.term}
                    </span>
                  </dt>
                  <dd className="font-plex-sans font-normal text-base leading-relaxed tabular-nums text-[var(--color-foreground)]/80 min-w-0">
                    {note.tip}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Link
                href="/fit-and-order-help"
                data-track-label="shopping_notes_fit_help"
                className="inline-flex items-center gap-2 font-plex-sans text-base font-medium text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)] rounded-sm"
              >
                Get fit and order help
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
