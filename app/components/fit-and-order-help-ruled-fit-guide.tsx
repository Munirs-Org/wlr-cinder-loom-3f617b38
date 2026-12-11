import Link from "next/link";

const steps = [
  {
    title: "Measure a favorite piece",
    body: "Lay it flat and note the chest width from underarm to underarm, plus the body length from shoulder to hem. Those two numbers tell you more than any letter label.",
  },
  {
    title: "Plan your layers",
    body: "When comparing a denim jacket or overshirt, measure a piece that already fits comfortably over a hoodie so the extra room is already built in.",
  },
  {
    title: "Compare before ordering",
    body: "Check any measurements on the product page and confirm whether they describe the garment flat or the body wearing it, then match them against your notes.",
  },
];

export default function FitAndOrderHelpRuledFitGuide() {
  return (
    <section
      id="before-you-choose-a-size"
      aria-labelledby="before-you-choose-a-size-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="before-you-choose-a-size-heading"
          className="font-newsreader text-3xl font-medium leading-tight text-foreground md:text-5xl"
        >
          Before You Choose a Size
        </h2>
        <p className="mt-4 max-w-[65ch] font-plex-sans text-base font-normal leading-relaxed text-foreground/80">
          Start with a garment you already like wearing.
        </p>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3 md:gap-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`min-w-0 md:px-8 ${
                i > 0 ? "border-t border-border pt-6 md:border-t-0 md:border-l md:pt-0" : "md:pl-0"
              } ${i === 0 ? "md:pr-8" : ""}`}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary font-plex-sans text-sm font-semibold tabular-nums text-primary"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 font-newsreader text-xl font-medium leading-snug text-foreground md:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 font-plex-sans text-base font-normal leading-relaxed text-foreground/80">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 border-t border-border pt-6">
          <Link
            href="/shop"
            data-track-label="fit_guide_shop"
            className="inline-flex items-center gap-2 font-plex-sans text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Browse the collection
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
