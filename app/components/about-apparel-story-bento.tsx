import Link from "next/link";

const highlights = [
  {
    label: "Heavyweight graphic and oversized tees",
    href: "/products/heavyweight-graphic-tees",
  },
  {
    label: "Pullover and zip hoodies",
    href: "/products/oversized-hoodies",
  },
  {
    label: "Denim jackets and layered overshirts",
    href: "/products/washed-denim-jackets",
  },
];

export default function AboutApparelStoryBento() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading + intro row */}
        <div className="max-w-3xl">
          <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-[var(--color-primary)]">
            What we carry
          </p>
          <h2
            id="about-story-heading"
            className="font-newsreader mt-3 text-[clamp(2rem,4vw,3.5rem)] font-normal leading-tight text-[var(--color-foreground)]"
          >
            About Cinder &amp; Loom Story
          </h2>
          <p className="font-plex-sans mt-4 text-base leading-relaxed text-[var(--color-foreground)]/80">
            The collection runs from heavyweight graphic tees to hoodies and
            denim layers. Look for oversized cuts, acid-wash finishes, and both
            washed and selvedge denim jackets.
          </p>
        </div>

        {/* Bento: tall silhouette left, two landscape details stacked right */}
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
            <img
              src="/assets/images/about__features__card-image.jpg"
              alt="Denim overshirt layered over a heavyweight tee, with the shoulder and hem visible"
              loading="eager"
              decoding="sync"
              className="h-full min-h-[320px] w-full object-cover md:aspect-[3/4]"
            />
          </figure>

          <div className="grid grid-cols-1 gap-3">
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
              <img
                src="/assets/images/home__features__card-image-4.jpg"
                alt="Ribbed hoodie cuff and adjoining seam"
                loading="eager"
                decoding="sync"
                className="h-56 w-full object-cover md:h-[calc(50%-6px)] md:min-h-[220px]"
              />
            </figure>
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
              <img
                src="/assets/images/about__features__card-image-3.jpg"
                alt="Washed denim with a metal button, topstitching, and a garment label"
                loading="eager"
                decoding="sync"
                className="h-56 w-full object-cover md:h-[calc(50%-6px)] md:min-h-[220px]"
              />
            </figure>
          </div>
        </div>

        {/* Assortment highlights with accent dots */}
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {highlights.map((item) => (
            <li key={item.label} className="min-w-0">
              <Link
                href={item.href}
                data-track-action="service_click"
                data-track-label={`service_${item.href.split("/").pop()}`}
                className="font-plex-sans group inline-flex items-center gap-2.5 text-base text-[var(--color-foreground)] underline-offset-4 hover:underline"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
