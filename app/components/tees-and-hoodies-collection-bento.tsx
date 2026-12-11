import Link from "next/link";

type Card = {
  title: string;
  blurb: string;
  image: string;
  alt: string;
  tall?: boolean;
};

const cards: Card[] = [
  {
    title: "Heavyweight graphic tees",
    blurb: "Dense cotton knits with prints that hold their edge wash after wash.",
    image: "/assets/images/about__features__card-image.jpg",
    alt: "Full silhouette of a heavyweight graphic tee",
    tall: true,
  },
  {
    title: "Acid-wash tees",
    blurb: "Hand-finished fades around the collar, seams, and label.",
    image: "/assets/images/tees-and-hoodies__product-grid__card-image-2.jpg",
    alt: "Acid-wash texture around a tee collar seam and label",
  },
  {
    title: "Pullover hoodies",
    blurb: "Ribbed cuffs and reinforced sleeve stitching on a relaxed cut.",
    image: "/assets/images/tees-and-hoodies__product-grid__card-image-3.jpg",
    alt: "Ribbed cuff and sleeve stitching on a pullover hoodie",
  },
  {
    title: "Zip hoodies",
    blurb: "Smooth zipper pulls and clean topstitching, layer-ready.",
    image: "/assets/images/tees-and-hoodies__product-grid__card-image-4.jpg",
    alt: "Zipper pull and topstitching on a zip hoodie",
  },
];

export default function TeesAndHoodiesCollectionBento() {
  return (
    <section
      id="explore-tees"
      aria-labelledby="explore-tees-heading"
      data-analytics-section="explore-tees"
      className="wlr-bg-editorial-rules w-full bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="font-plex-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#e0223c]">
            The Collection
          </p>
          <h2
            id="explore-tees-heading"
            className="mt-3 font-newsreader text-4xl font-normal leading-tight text-balance text-[#141412] md:text-5xl"
          >
            Explore Heavyweight Streetwear Tees
          </h2>
          <p className="mt-4 font-plex-sans text-base leading-relaxed text-[#141412]/80">
            Browse graphic tees, acid washes, and two ways to wear a hoodie.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:grid-rows-2">
          {cards.map((card) => (
            <Link
              key={card.title}
              href="/shop"
              data-track-action="service_click"
              data-track-label={`service_${card.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e0ded6] bg-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7] focus-visible:outline-none ${
                card.tall ? "lg:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  card.tall ? "aspect-[3/4] lg:aspect-auto lg:min-h-[420px]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#e0223c]"
                />
                <h3 className="font-plex-sans text-lg font-semibold leading-snug text-[#141412]">
                  {card.title}
                </h3>
                <p className="font-plex-sans text-sm leading-relaxed text-[#141412]/75">
                  {card.blurb}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
