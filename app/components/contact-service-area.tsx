export default function ContactServiceArea() {
  return (
    <section
      id="service-area"
      aria-labelledby="service-area-heading"
      className="w-full bg-[#f0efe9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-baseline md:gap-6">
          <div>
            <p className="font-plex-sans text-xs font-medium uppercase tracking-wider text-[#141412]/60">
              Service area
            </p>
            <h2
              id="service-area-heading"
              className="mt-1 font-plex-sans text-lg font-semibold text-[#141412]"
            >
              Los Angeles, CA
            </h2>
          </div>
          <div className="border-t border-[#e0ded6] pt-4 md:border-t-0 md:pt-0">
            <p className="font-plex-sans text-sm font-normal leading-relaxed text-[#141412]">
              Shop tees, hoodies, and denim through our online store. Orders ship
              across the United States from our Los Angeles base, and our team is
              happy to help with sizing, fabric, and order questions before you
              check out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
