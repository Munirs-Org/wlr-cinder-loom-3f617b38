export default function HomeApparelBento() {
  const closeUps = [
    {
      src: "/assets/images/home__features__card-image-2.jpg",
      alt: "Washed denim cuff with visible edge stitching.",
      label: "Cuff",
    },
    {
      src: "/assets/images/home__features__card-image-3.jpg",
      alt: "Woven garment label stitched onto gray knit.",
      label: "Label",
    },
    {
      src: "/assets/images/home__features__card-image-4.jpg",
      alt: "Rows of stitching along a washed denim pocket seam.",
      label: "Seam",
    },
    {
      src: "/assets/images/home__features__card-image-5.jpg",
      alt: "Metal button next to a stitched buttonhole on washed denim.",
      label: "Hardware",
    },
  ];

  return (
    <section
      id="layer-study"
      aria-labelledby="layer-study-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[#e0223c]">
            Layer Study
          </p>
          <h2
            id="layer-study-heading"
            className="font-newsreader mt-3 text-4xl font-normal leading-tight text-foreground md:text-5xl"
          >
            See How the Layers Hang
          </h2>
          <p className="font-plex-sans mt-4 text-base leading-relaxed text-foreground/80">
            See how tees, hoodies, and denim sit together, then look closer at
            the cuffs, seams, and hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,1fr))] md:grid-rows-2 md:gap-3">
          <figure className="min-w-0 overflow-hidden rounded-xl border border-[#e0ded6] bg-white md:row-span-2">
            <img
              src="/assets/images/home__features__card-image.jpg"
              alt="Two hanging outfits show how a zip hoodie and a denim jacket layer over tees."
              loading="eager"
              decoding="sync"
              className="h-72 w-full object-cover md:h-full md:min-h-[520px]"
            />
          </figure>

          {closeUps.map((item) => (
            <figure
              key={item.label}
              className="group relative min-w-0 overflow-hidden rounded-xl border border-[#e0ded6] bg-white"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="eager"
                decoding="sync"
                className="h-48 w-full object-cover md:h-full md:min-h-[240px]"
              />
              <figcaption className="font-plex-sans absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#141412]">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
