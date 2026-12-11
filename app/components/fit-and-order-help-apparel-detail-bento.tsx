export default function FitAndOrderHelpApparelDetailBento() {
  return (
    <section
      id="layers-up-close"
      aria-labelledby="layers-up-close-heading"
      className="w-full bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-8 max-w-2xl">
          <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
            Layers Up Close
          </p>
          <h2
            id="layers-up-close-heading"
            className="font-newsreader mt-3 text-3xl font-medium leading-tight text-[var(--color-foreground)] md:text-5xl"
          >
            A Closer Look at Layers
          </h2>
          <p className="font-plex-sans mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]">
            Look at where the hems land, how the cuffs stack, and how the outer
            layer sits over the hoodie.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:grid-rows-2">
          <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white md:row-span-2">
            <img
              src="/assets/images/denim__hero__background.jpg"
              alt="A washed denim jacket over a hoodie with both hems visible"
              loading="eager"
              decoding="sync"
              className="h-72 w-full object-cover md:h-full md:min-h-[520px]"
            />
          </figure>

          <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
            <img
              src="/assets/images/about__features__card-image-3.jpg"
              alt="Denim cuff stitching and a metal button next to a ribbed hoodie cuff"
              loading="eager"
              decoding="sync"
              className="h-56 w-full object-cover md:h-full md:min-h-[240px]"
            />
          </figure>

          <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white">
            <img
              src="/assets/images/home__hero__background.jpg"
              alt="Woven neck label, hoodie zipper, and washed denim collar"
              loading="eager"
              decoding="sync"
              className="h-56 w-full object-cover md:h-full md:min-h-[240px]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
