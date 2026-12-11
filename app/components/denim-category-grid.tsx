import Link from "next/link";

type Category = {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  tall?: boolean;
};

const categories: Category[] = [
  {
    label: "Selvedge Denim Jackets",
    title: "Selvedge Denim Jackets",
    description:
      "Rigid selvedge denim cut clean, with a silhouette that breaks in over time.",
    image: "/assets/images/denim__product-grid__card-image.jpg",
    alt: "Selvedge denim jacket silhouette from Cinder & Loom",
    tall: true,
  },
  {
    label: "Washed Denim Jackets",
    title: "Washed Denim Jackets",
    description:
      "Acid and stone washes with softened hand feel and lived-in color.",
    image: "/assets/images/denim__product-grid__card-image-2.jpg",
    alt: "Close detail of a washed denim jacket from Cinder & Loom",
  },
  {
    label: "Denim Overshirts",
    title: "Denim Overshirts",
    description:
      "Layered overshirts built to sit over tees and under jackets.",
    image: "/assets/images/denim__product-grid__card-image-3.jpg",
    alt: "Close detail of a denim overshirt from Cinder & Loom",
  },
];

export default function DenimCategoryGrid() {
  return (
    <section
      id="denim-collection"
      aria-labelledby="denim-collection-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="denim-collection-heading"
          className="font-newsreader font-normal text-[clamp(2rem,3.5vw,3.5rem)] leading-tight text-foreground"
        >
          Explore Denim Jackets and Overshirts
        </h2>
        <p className="mt-3 max-w-[65ch] font-plex-sans text-sm leading-relaxed text-foreground/80">
          Browse selvedge jackets, washed denim jackets, and denim overshirts.
        </p>
        <hr className="mt-6 border-border" />

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:grid-rows-2">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={`/shop?category=${encodeURIComponent(category.title)}`}
              data-track-action="service_click"
              data-track-label={`service_${category.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "")}`}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                category.tall ? "md:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-surface-alt ${
                  category.tall
                    ? "aspect-[4/5] md:aspect-auto md:min-h-[420px] md:flex-1"
                    : "aspect-[16/10]"
                }`}
              >
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <span className="font-plex-sans text-xs font-medium uppercase tracking-widest text-primary">
                  {category.label}
                </span>
                <h3 className="font-newsreader font-normal text-xl leading-snug text-foreground">
                  {category.title}
                </h3>
                <p className="font-plex-sans text-sm leading-relaxed text-foreground/80">
                  {category.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 font-plex-sans text-sm font-semibold text-foreground">
                  Shop the collection
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    <path
                      d="M2 8h11M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
