import Link from "next/link";
import { Layers, Droplets, Ruler } from "lucide-react";

const rows = [
  {
    icon: Layers,
    title: "Weave",
    copy: "Look for the finished edge on selvedge denim.",
  },
  {
    icon: Droplets,
    title: "Wash",
    copy: "Compare how the finish looks at seams and cuffs.",
  },
  {
    icon: Ruler,
    title: "Fit",
    copy: "Check garment measurements before layering over a hoodie.",
  },
];

export default function DenimRuledDenimGuide() {
  return (
    <section
      id="denim-shopping-guide"
      data-analytics-section="denim-shopping-guide"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div className="min-w-0">
            <p className="font-plex-sans font-medium text-xs uppercase tracking-widest text-[var(--color-primary)]">
              Denim Shopping Guide
            </p>
            <h2 className="mt-3 font-newsreader font-normal text-[clamp(2rem,3.5vw,3.5rem)] leading-tight text-[var(--color-foreground)]">
              Weave, Wash, and Fit
            </h2>
            <p className="mt-4 max-w-[45ch] font-plex-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
              Compare the fabric and finish, then check the fit for what you
              plan to wear underneath.
            </p>
            <Link
              href="/fit-and-order-help"
              data-track-label="denim-guide_fit_help"
              className="mt-6 inline-flex items-center gap-2 font-plex-sans font-semibold text-base text-[var(--color-primary)] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-alt)]"
            >
              Fit and Order Help
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <ul className="min-w-0 border-t border-[var(--color-border)]">
            {rows.map(({ icon: Icon, title, copy }) => (
              <li
                key={title}
                className="flex items-start gap-5 border-b border-[var(--color-border)] py-6"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-plex-sans font-semibold text-base text-[var(--color-foreground)]">
                    {title}
                  </h3>
                  <p className="mt-1 font-plex-sans font-normal text-base leading-relaxed text-[var(--color-foreground)]/80">
                    {copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
