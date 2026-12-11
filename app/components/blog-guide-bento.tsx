import Link from "next/link";

type GuideCard = {
  category: string;
  title: string;
  body: string;
  href: string;
  image: string;
  alt: string;
  frameClass: string;
};

const cards: GuideCard[] = [
  {
    category: "Fit",
    title: "Heavyweight Tee Fit",
    body: "Compare chest width and body length with a tee you already wear.",
    href: "/blog#weight",
    image: "/assets/images/shop__product-grid__card-image.jpg",
    alt: "Oversized tee laid flat with its dropped shoulders and wide sleeves visible.",
    frameClass: "aspect-[3/4] lg:aspect-auto lg:h-full",
  },
  {
    category: "Wash",
    title: "Acid-Wash Care",
    body: "Check the care label and look at how the wash varies across the garment.",
    href: "/blog#wash",
    image: "/assets/images/tees-and-hoodies__product-grid__card-image-2.jpg",
    alt: "Mottled acid-wash cotton around a collar seam and care label.",
    frameClass: "aspect-[16/9]",
  },
  {
    category: "Construction",
    title: "Denim Layer Construction",
    body: "Look closely at cuffs, seams, and hardware.",
    href: "/blog#construction",
    image: "/assets/images/shop__product-grid__card-image-3.jpg",
    alt: "Washed denim cuff with two rows of stitching and a metal button.",
    frameClass: "aspect-[16/9]",
  },
];

export default function BlogGuideBento() {
  return (
    <section
      id="explore-streetwear-blog"
      aria-labelledby="explore-streetwear-blog-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-plex-sans text-xs font-medium uppercase tracking-widest text-[#e0223c]">
            Streetwear Blog
          </p>
          <h2
            id="explore-streetwear-blog-heading"
            className="mt-3 font-newsreader text-[clamp(2.25rem,4vw,4rem)] font-normal leading-tight text-balance text-foreground"
          >
            Explore Streetwear Blog
          </h2>
          <p className="mt-4 font-plex-sans text-base leading-relaxed text-foreground/80">
            Guides to fit, wash, and fabric.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:[&>*:first-child]:row-span-2 lg:gap-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e0ded6] bg-white focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7]"
            >
              <div className={`w-full overflow-hidden bg-[#f0efe9] ${card.frameClass}`}>
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex items-center gap-2 font-plex-sans text-xs font-medium uppercase tracking-widest text-foreground/70">
                  <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#e0223c]" />
                  {card.category}
                </p>
                <h3 className="mt-2 font-newsreader text-xl font-medium leading-snug text-foreground group-hover:underline group-focus-visible:underline">
                  {card.title}
                </h3>
                <p className="mt-2 font-plex-sans text-sm leading-relaxed text-foreground/80">
                  {card.body}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
