"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const OPTIONS = [
  { value: "all", label: "All apparel", href: "/shop", cta: "Shop the Collection" },
  { value: "tees", label: "Tees and hoodies", href: "/tees-and-hoodies", cta: "Shop Tees and Hoodies" },
  { value: "denim", label: "Denim", href: "/denim", cta: "Shop Denim" },
];

export default function BlogShoppingSelector() {
  const [value, setValue] = useState("all");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item");
    if (item === "tees-and-hoodies") setValue("tees");
    else if (item === "denim") setValue("denim");
  }, []);

  const active = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0];

  return (
    <section
      data-analytics-section="blog-shopping-selector"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-xl border border-[#e0ded6] bg-background p-6 md:p-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-6">
            <div className="min-w-0">
              <p className="font-plex-sans font-medium text-xs uppercase tracking-widest text-[#e0223c]">
                Compare a Layer
              </p>
              <h2 className="font-newsreader font-normal text-balance text-[clamp(2rem,3vw,3.25rem)] leading-tight text-[#141412]">
                What Do You Want to Compare?
              </h2>
              <p className="font-plex-sans font-normal text-base leading-relaxed text-[#141412]">
                Choose a garment category to shop.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="garment-selector"
                  className="font-plex-sans font-medium text-xs uppercase tracking-widest text-[#141412]"
                >
                  Garment
                </label>
                <select
                  id="garment-selector"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full min-w-0 rounded-md border border-[#e0ded6] bg-white px-4 py-3 font-plex-sans text-base text-[#141412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0223c]"
                >
                  {OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <Link
                href={active.href}
                data-track-label={`blog_selector_${active.value}`}
                className="inline-flex min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#e0223c] px-6 py-3 font-plex-sans font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0223c] focus-visible:ring-offset-2"
              >
                <span className="min-w-0">{active.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <p aria-live="polite" className="font-plex-sans text-sm text-[#141412]">
                {hydrated
                  ? `Collection: ${active.label}`
                  : "Collection: All apparel"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
