import Link from "next/link";
import { ArrowRight } from "lucide-react";

const rows = [
  {
    name: "Heavyweight Graphic Tees",
    description:
      "Dense cotton tees with prints that hold their edge wash after wash.",
    href: "/products/heavyweight-graphic-tees",
  },
  {
    name: "Acid Wash T-Shirts",
    description:
      "Hand-finished fades and marbled washes, each shirt one of a kind.",
    href: "/products/acid-wash-t-shirts",
  },
  {
    name: "Oversized Hoodies",
    description:
      "Pullover and zip styles cut roomy with heavyweight fleece inside.",
    href: "/products/oversized-hoodies",
  },
];

export default function HomeRuledCategoryIndex() {
  return (
    <section
      id="explore-streetwear"
      aria-labelledby="explore-streetwear-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="explore-streetwear-heading"
          className="font-newsreader font-normal text-4xl md:text-5xl leading-tight text-foreground"
        >
          Explore Streetwear
        </h2>
        <p className="mt-3 max-w-xl font-plex-sans font-normal text-base leading-relaxed text-foreground/70">
          Start with a tee or find a layer to wear over it.
        </p>

        <div className="mt-10 border-t border-border">
          <ul className="grid grid-cols-1 gap-0">
            {rows.map((row) => (
              <li key={row.href} className="border-b border-border">
                <Link
                  href={row.href}
                  data-track-action="service_click"
                  data-track-label={`service_${row.href.split("/").pop()}`}
                  className="group relative flex min-h-[44px] grid-cols-1 items-center gap-2 py-6 outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] md:items-center md:gap-8"
                >
                  <span className="min-w-0 font-newsreader font-normal text-2xl leading-snug text-foreground transition-colors group-hover:text-primary">
                    {row.name}
                  </span>
                  <span className="min-w-0 font-plex-sans font-normal text-base leading-relaxed text-foreground/70">
                    {row.description}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 text-foreground/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary md:block"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
