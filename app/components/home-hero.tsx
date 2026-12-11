import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-editorial-rules bg-background"
      style={{
        minHeight: "max(85svh, calc(100svh - var(--site-header-height, 72px)))",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="font-plex-sans mb-4 text-xs font-semibold uppercase tracking-widest text-[#e0223c]">
              Cinder &amp; Loom
            </p>
            <h1 className="font-newsreader text-[clamp(3rem,6vw,6rem)] font-normal leading-[0.98] tracking-tight text-[#141412]">
              Streetwear
            </h1>
            <p className="font-plex-sans mt-5 max-w-[42ch] text-base leading-relaxed text-[#141412] md:text-lg">
              Start with a heavyweight tee, then add a pullover, zip hoodie, or
              washed denim jacket.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                data-track-label="hero_shop_the_collection"
                className="font-plex-sans inline-flex items-center justify-center rounded-[8px] bg-[#e0223c] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#c81d33] focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fafaf7]"
              >
                Shop the Collection
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#e0ded6] bg-[#f0efe9]">
              <img
                src="/assets/images/home__hero__background.jpg"
                alt="A heavyweight tee, gray zip hoodie, and washed denim jacket layered on concrete."
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
