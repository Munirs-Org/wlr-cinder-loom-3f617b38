export default function FaqRuledProofStrip() {
  const facts = [
    "Based in Los Angeles, CA",
    "Heavyweight tees, hoodies, and denim",
    "Online cart and checkout",
  ];

  return (
    <section
      id="store-at-a-glance"
      aria-labelledby="store-at-a-glance-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="store-at-a-glance-heading" className="sr-only">
          Store at a glance
        </h2>
        <ul className="grid grid-cols-1 divide-y divide-[#e0ded6] border-y border-[#e0ded6] md:grid-cols-3 md:divide-x md:divide-y-0">
          {facts.map((fact) => (
            <li
              key={fact}
              className="flex min-w-0 items-center gap-3 py-5 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#e0223c]"
              />
              <span className="min-w-0 font-plex-sans text-sm font-medium leading-relaxed text-[#141412]">
                {fact}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
