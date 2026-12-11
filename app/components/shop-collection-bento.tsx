const cards = [
  {
    href: "/denim",
    label: "Denim",
    title: "Denim Jackets & Overshirts",
    description: "Selvedge and washed jackets, plus denim overshirts.",
    image: "/assets/images/shop__product-grid__card-image.jpg",
    alt: "Washed denim jacket with its sleeves spread flat",
    tall: true,
  },
  {
    href: "/tees-and-hoodies",
    label: "Tees & Hoodies",
    title: "Heavyweight Tees & Hoodies",
    description: "Heavyweight graphic tees, acid-wash styles, and pullover and zip hoodies.",
    image: "/assets/images/shop__product-grid__card-image-2.jpg",
    alt: "Heavyweight tee collar beside a ribbed hoodie cuff",
    tall: false,
  },
  {
    href: "/fit-and-order-help",
    label: "Fit & Order Help",
    title: "Fit & Order Help",
    description: "Find help with sizing and placing an order.",
    image: "/assets/images/shop__product-grid__card-image-3.jpg",
    alt: "Garment label, denim stitching, and metal button",
    tall: false,
  },
];

export default function ShopCollectionBento() {
  const denim = cards[0];
  const right = cards.slice(1);

  return (
    <section
      id="browse-collection"
      aria-labelledby="browse-collection-heading"
      data-analytics-section="browse-collection"
      className="wlr-bg-editorial-rules bg-[var(--color-surface)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-8 md:mb-10">
          <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            The Collection
          </p>
          <h2
            id="browse-collection-heading"
            className="mt-2 font-newsreader text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-tight text-[var(--color-foreground)]"
          >
            Browse Streetwear Shop
          </h2>
          <p className="mt-3 max-w-[60ch] font-plex-sans text-sm leading-relaxed text-[var(--color-foreground)]/75">
            Start with denim, explore tees and hoodies, or get help before ordering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:grid-rows-[auto_auto] md:gap-4">
          {/* Tall left anchor: denim silhouette */}
          <article className="group relative min-w-0 overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-background)] md:row-span-2">
            <Link
              href={denim.href}
              className="after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
              data-track-action="service_click"
              data-track-label="service_denim"
              aria-label={`${denim.title}: ${denim.description}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[520px]">
                <img
                  src={denim.image}
                  alt={denim.alt}
                  width={960}
                  height={1200}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-5 md:p-6">
                <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                  {denim.label}
                </p>
                <h3 className="mt-1.5 font-newsreader text-xl font-medium leading-snug text-[var(--color-foreground)] underline-offset-4 group-hover:underline group-focus-visible:underline md:text-2xl">
                  {denim.title}
                </h3>
                <p className="mt-2 font-plex-sans text-sm leading-relaxed text-[var(--color-foreground)]/75">
                  {denim.description}
                </p>
              </div>
            </Link>
          </article>

          {/* Right column: two shorter cards */}
          {right.map((card) => (
            <article
              key={card.href}
              className="group relative min-w-0 overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <Link
                href={card.href}
                className="after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
                data-track-action="service_click"
                data-track-label={`service_${card.href.replace("/", "")}`}
                aria-label={`${card.title}: ${card.description}`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={800}
                    height={450}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-5">
                  <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                    {card.label}
                  </p>
                  <h3 className="mt-1.5 font-newsreader text-xl font-medium leading-snug text-[var(--color-foreground)] underline-offset-4 group-hover:underline group-focus-visible:underline">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-plex-sans text-sm leading-relaxed text-[var(--color-foreground)]/75">
                    {card.description}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
