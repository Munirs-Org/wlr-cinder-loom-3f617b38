export default function FitAndOrderHelpRuledOrderCheck() {
  const checklist = [
    "Review the size, color or wash, and quantity for each item in your cart.",
    "Check your delivery address and review the order total before paying.",
    "Already ordered? Include your order number when you contact us, if you have it.",
  ];

  return (
    <section
      id="order-check"
      aria-labelledby="order-check-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div>
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[#e0223c]">
              Checkout
            </p>
            <h2
              id="order-check-heading"
              className="font-newsreader mt-3 text-3xl font-medium leading-tight text-[#141412] md:text-5xl"
            >
              Before You Check Out
            </h2>
          </div>

          <ul className="border-t border-[#e0ded6]">
            {checklist.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-4 border-b border-[#e0ded6] py-5"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#e0223c]"
                />
                <p className="font-plex-sans text-base font-normal leading-relaxed text-[#141412]">
                  {line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
