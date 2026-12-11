import Link from "next/link";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      data-analytics-section="hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[#fafaf7]"
    >
      <div className="relative">
        {/* Full-width photo anchored to the top of the hero */}
        <div className="relative h-[52svh] min-h-[320px] w-full overflow-hidden md:h-[58svh]">
          <img
            src="/assets/images/contact__hero__background.jpg"
            alt="Layered Cinder & Loom tee, hoodie, and denim jacket still life"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          {/* Directional edge gradient fading toward the lower edge only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#fafaf7]/40"
          />
        </div>

        {/* Nearly opaque warm off-white panel overlapping the photo's lower edge */}
        <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 md:-mt-24 md:px-12">
          <div className="rounded-xl border border-[#e0ded6] bg-[#fafaf7]/95 px-6 py-8 shadow-sm backdrop-blur-sm md:px-12 md:py-12">
            <div className="grid grid-cols-1 items-start gap-6">
              <div className="max-w-3xl">
                <p className="font-plex-sans text-xs font-medium uppercase tracking-wider text-[#141412]/70">
                  Cinder &amp; Loom · Los Angeles, CA
                </p>
                <h1
                  id="contact-hero-heading"
                  className="font-newsreader mt-3 text-[clamp(2rem,5vw,4.75rem)] font-normal leading-none tracking-tight text-[#141412]"
                >
                  Contact Cinder &amp; Loom
                </h1>
                <p className="font-plex-sans mt-5 max-w-[48ch] text-base font-normal leading-relaxed text-[#141412]/80 md:text-lg">
                  Ask us about tee and hoodie sizing, denim fit, or an order you
                  placed online.
                </p>
                <div className="mt-8 flex min-w-0 flex-wrap items-center gap-4">
                  <Link
                    href="/contact#contact-form"
                    data-track-label="hero_send_message"
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#e0223c] px-6 py-3 font-plex-sans text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Send a Message
                  </Link>
                  <Link
                    href="/fit-and-order-help"
                    data-track-label="hero_fit_order_help"
                    className="font-plex-sans inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-[#141412] underline decoration-[#141412]/40 underline-offset-4 transition-colors hover:decoration-[#e0223c] hover:text-[#e0223c] focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Fit &amp; Order Help
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
