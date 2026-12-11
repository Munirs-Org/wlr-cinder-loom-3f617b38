"use client";

import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import {
  Shirt,
  Layers,
  Ruler,
  Truck,
  RefreshCcw,
  Sparkles,
  Check,
  ArrowRight,
  MessageCircle,
  Tag,
} from "lucide-react";

export type ProductData = unknown;

const FEATURE_ICONS = [Shirt, Layers, Ruler, Truck, RefreshCcw, Sparkles];

function priceLabel(price: unknown): string | null {
  if (typeof price === "number" && Number.isFinite(price) && price > 0) {
    return `$${price.toFixed(2)}`;
  }
  return null;
}

export function ProductTemplate({ data }: { data: ProductData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const sections: CptView["sections"] = Array.isArray(view.sections) ? view.sections : [];
  const features: CptView["features"] = Array.isArray(view.features) ? view.features : [];
  const faqs: CptView["faqs"] = Array.isArray(view.faqs) ? view.faqs : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];
  const relatedLinks: CptView["relatedLinks"] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices: CptView["availableServices"] = Array.isArray(view.availableServices)
    ? view.availableServices
    : [];
  const processSteps: CptView["process"]["steps"] = Array.isArray(view.process?.steps) ? view.process.steps : [];
  const processHeading: string = typeof view.process?.heading === "string" ? view.process.heading : "";
  const parentArea = view.parentArea;
  const parentService = view.parentService;
  const numericPrice: number | null =
    typeof (data as { price?: unknown })?.price === "number" &&
    Number.isFinite((data as { price?: number }).price as number)
      ? ((data as { price?: number }).price as number)
      : null;
  const price: string | null = priceLabel(numericPrice);

  const firstEyebrowSeed: string | null =
    typeof view.seo?.firstH2 === "string" && view.seo.firstH2.length > 0 ? view.seo.firstH2 : null;

  const addToCart = (event: React.MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    if (numericPrice === null) return;
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: { slug: view.slug, title: view.title, price: numericPrice, currency: "USD" },
      })
    );
  };

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* 1 — Opening: full-bleed photograph with directional scrim, actions anchored low-left */}
      <section className="relative w-full min-h-[100svh] flex flex-col wlr-bg-editorial-rules">
        {view.featuredImageUrl ? (
          <img
            src={view.featuredImageUrl}
            alt={view.title}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" aria-hidden="true" />
        <div className="relative flex-1 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-6xl px-6 pb-14 pt-28">
            {view.category ? (
              <p className="mb-4 inline-flex items-center gap-2 border border-white/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white">
                <Tag className="h-3 w-3" aria-hidden="true" />
                {view.category}
              </p>
            ) : null}
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] text-white max-w-3xl">
              {hero?.headline ? hero.headline : view.title}
            </h1>
            {hero?.subheadline ? (
              <p className="mt-5 max-w-xl text-base md:text-lg text-neutral-200">{hero.subheadline}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {price ? (
                <span className="text-white text-lg font-medium border border-white/40 px-4 py-2">{price}</span>
              ) : null}
              {numericPrice !== null ? (
                <button
                  type="button"
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) => addToCart(event)}
                  className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-7 py-3 text-sm font-medium uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Add to Cart
                </button>
              ) : null}
              <Link
                href={hero?.ctaLink ? hero.ctaLink : "#details"}
                className="inline-flex items-center gap-2 border border-white/60 text-white px-7 py-3 text-sm font-medium uppercase tracking-widest hover:bg-white hover:text-[var(--foreground)] transition-colors"
              >
                {hero?.ctaText ? hero.ctaText : "View Details"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {tags.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {tags.map((tag: string) => (
                  <li
                    key={tag}
                    className="border border-white/30 bg-black/30 text-neutral-100 px-3 py-1 text-xs tracking-wide"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>

      {/* 2 — Details: tabbed detail groups rendered as ruled bands laid out by layoutHint */}
      <section id="details" className="w-full border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-[var(--border)] pb-3 text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
            {(sections.length > 0
              ? sections.map((section: CptView["sections"][number]) => section.heading)
              : [view.title]
            ).map((label: string, i: number) => (
              <span key={`${label}-${i}`} className={i === 0 ? "text-[var(--foreground)]" : undefined}>
                {String(i + 1).padStart(2, "0")} — {label}
              </span>
            ))}
          </div>

          {sections.length === 0 ? (
            <p className="mt-8 text-[var(--muted-foreground)]">
              Full product specifications are being prepared. Contact us for fabric weights, washes, and sizing.
            </p>
          ) : null}

          {sections.map((section: CptView["sections"][number], i: number) => {
            const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
            const stats: CptView["sections"][number]["stats"] = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders: string[] = section.table?.headers ?? [];
            const tableRows: string[][] = section.table?.rows ?? [];
            const eyebrow: string =
              i === 0 && !section.eyebrow && firstEyebrowSeed ? firstEyebrowSeed : section.eyebrow;
            const imageLeft: boolean = i % 2 === 0;

            if (section.layoutHint === "comparison-table" && tableHeaders.length > 0) {
              return (
                <div key={section.id} className="mt-12">
                  {eyebrow ? (
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                  ) : null}
                  <h2 className="mt-2 font-serif text-3xl">{section.heading}</h2>
                  <div className="mt-6 overflow-x-auto border border-[var(--border)]">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                          {tableHeaders.map((header: string) => (
                            <th key={header} className="px-4 py-3 font-medium uppercase tracking-wider text-xs">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tableRows.map((row: string[], r: number) => (
                          <tr key={`row-${r}`} className="border-b border-[var(--border)] last:border-b-0">
                            {row.map((cell: string, c: number) => (
                              <td key={`cell-${r}-${c}`} className="px-4 py-3 text-[var(--muted-foreground)]">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {paragraphs.map((paragraph: string, p: number) => (
                    <p key={`p-${p}`} className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            }

            if (section.layoutHint === "metrics-band" && stats.length > 0) {
              return (
                <div key={section.id} className="mt-12">
                  {eyebrow ? (
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                  ) : null}
                  <h2 className="mt-2 font-serif text-3xl">{section.heading}</h2>
                  <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)]">
                    {stats.map((stat: { value: string; label: string }, s: number) => (
                      <div key={`stat-${s}`} className="bg-[var(--surface)] p-6">
                        <dt className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                          {stat.label}
                        </dt>
                        <dd className="mt-2 font-serif text-3xl text-[var(--foreground)]">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {paragraphs.map((paragraph: string, p: number) => (
                    <p key={`mp-${p}`} className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            }

            if (section.layoutHint === "card-grid" && bullets.length > 0) {
              return (
                <div key={section.id} className="mt-12">
                  {eyebrow ? (
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                  ) : null}
                  <h2 className="mt-2 font-serif text-3xl">{section.heading}</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {bullets.map((bullet: string, b: number) => (
                      <div
                        key={`bullet-${b}`}
                        className="border border-[var(--border)] bg-[var(--surface-alt)] p-5 text-sm text-[var(--muted-foreground)]"
                      >
                        <span className="mb-2 block font-serif text-lg text-[var(--foreground)]">
                          {String(b + 1).padStart(2, "0")}
                        </span>
                        {bullet}
                      </div>
                    ))}
                  </div>
                  {paragraphs.map((paragraph: string, p: number) => (
                    <p key={`cp-${p}`} className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            }

            if (section.layoutHint === "checklist" && bullets.length > 0) {
              return (
                <div key={section.id} className="mt-12 grid gap-10 md:grid-cols-2">
                  <div>
                    {eyebrow ? (
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                    ) : null}
                    <h2 className="mt-2 font-serif text-3xl">{section.heading}</h2>
                    <ul className="mt-6 space-y-3">
                      {bullets.map((bullet: string, b: number) => (
                        <li key={`check-${b}`} className="flex items-start gap-3 text-sm text-[var(--muted-foreground)]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {section.imageUrl ? (
                    <img
                      src={section.imageUrl}
                      alt={section.imageAlt}
                      loading="eager"
                      decoding="sync"
                      className="h-64 w-full rounded object-cover"
                    />
                  ) : null}
                </div>
              );
            }

            // split-image / icon-list / default: text beside photo, alternating sides
            return (
              <div key={section.id} className="mt-12 grid items-center gap-10 md:grid-cols-2">
                <div className={imageLeft ? "md:order-1" : "md:order-2"}>
                  {eyebrow ? (
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">{eyebrow}</p>
                  ) : null}
                  <h2 className="mt-2 font-serif text-3xl">{section.heading}</h2>
                  {paragraphs.map((paragraph: string, p: number) => (
                    <p key={`sp-${p}`} className="mt-4 text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                  {section.layoutHint === "icon-list" && bullets.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {bullets.map((bullet: string, b: number) => {
                        const Icon = FEATURE_ICONS[b % FEATURE_ICONS.length];
                        return (
                          <li key={`icon-${b}`} className="flex items-start gap-3 text-sm text-[var(--muted-foreground)]">
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                            {bullet}
                          </li>
                        );
                      })}
                    </ul>
                  ) : bullets.length > 0 ? (
                    <ul className="mt-6 space-y-2 text-sm text-[var(--muted-foreground)] list-disc list-inside">
                      {bullets.map((bullet: string, b: number) => (
                        <li key={`plain-${b}`}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {section.imageUrl ? (
                  <img
                    src={section.imageUrl}
                    alt={section.imageAlt}
                    loading="eager"
                    decoding="sync"
                    className={`h-80 w-full rounded object-cover ${imageLeft ? "md:order-2" : "md:order-1"}`}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 — Work: uniform gallery grid of real work with short captions */}
      {features.length > 0 ? (
        <section className="w-full bg-[var(--surface-alt)] border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="font-serif text-3xl">The Collection, Up Close</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature: { title: string; description: string }, i: number) => {
                const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                return (
                  <figure
                    key={`${feature.title}-${i}`}
                    className="border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <Icon className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                    <figcaption className="mt-4">
                      <h3 className="font-serif text-xl text-[var(--foreground)]">{feature.title}</h3>
                      <p className="mt-2 text-sm text-[var(--muted-foreground)]">{feature.description}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Process: numbered steps, horizontal on desktop */}
      {processSteps.length > 0 ? (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 py-16">
            {processHeading ? <h2 className="font-serif text-3xl">{processHeading}</h2> : null}
            <ol className="mt-8 grid gap-8 md:grid-cols-4">
              {processSteps.map((step: { title: string; description: string }, i: number) => (
                <li key={`${step.title}-${i}`} className="border-t-2 border-[var(--primary)] pt-4">
                  <span className="font-serif text-2xl text-[var(--primary)]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-medium text-[var(--foreground)]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* 4 — Questions: key questions answered as callouts inside a contrasting band */}
      {faqs.length > 0 ? (
        <section className="w-full bg-[#141412] text-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="font-serif text-3xl text-white">Questions, Answered</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {faqs.slice(0, 3).map((faq: { question: string; answer: string }, i: number) => (
                <div key={`${faq.question}-${i}`} className="border border-white/20 p-6">
                  <h3 className="font-serif text-lg text-white">{faq.question}</h3>
                  <p className="mt-3 text-sm text-neutral-200">{faq.answer}</p>
                </div>
              ))}
            </div>
            {faqs.length > 3 ? (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {faqs.slice(3).map((faq: { question: string; answer: string }, i: number) => (
                  <details
                    key={`extra-${faq.question}-${i}`}
                    className="border border-white/20 p-4 text-sm text-neutral-200"
                  >
                    <summary className="cursor-pointer font-medium text-white">{faq.question}</summary>
                    <p className="mt-2">{faq.answer}</p>
                  </details>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 5 — Next Step: short pitch beside compact inquiry form with visible labels */}
      {cta?.headline ? (
        <section className="w-full border-b border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)]">Next Step</p>
              <h2 className="mt-2 font-serif text-3xl">{cta.headline}</h2>
              {cta.description ? (
                <p className="mt-4 text-[var(--muted-foreground)]">{cta.description}</p>
              ) : null}
              {availableServices.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {availableServices.map((service: { label: string; href: string }) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
              {parentService ? (
                <p className="mt-6 text-sm text-[var(--muted-foreground)]">
                  Part of{" "}
                  <Link href={parentService.href} className="text-[var(--primary)] underline">
                    {parentService.label}
                  </Link>
                </p>
              ) : null}
              {parentArea ? (
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Serving{" "}
                  <Link href={parentArea.href} className="text-[var(--primary)] underline">
                    {parentArea.label}
                  </Link>
                </p>
              ) : null}
            </div>
            <form
              className="border border-[var(--border)] bg-[var(--surface-alt)] p-6"
              onSubmit={(event: React.FormEvent<HTMLFormElement>) => event.preventDefault()}
            >
              <div className="grid gap-4">
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-[var(--foreground)]">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-[var(--foreground)]">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-[var(--foreground)]">Message</span>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-white px-6 py-3 text-sm font-medium uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {cta.buttonText ? cta.buttonText : "Send Inquiry"}
                </button>
              </div>
            </form>
          </div>
        </section>
      ) : null}

      {/* Related products */}
      <section className="w-full">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-3xl">More from Cinder &amp; Loom</h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="products"
              contextual={{ currentSlug: view.slug, tags: tags }}
              limit={3}
            />
          </div>
          {relatedLinks.length > 0 ? (
            <ul className="mt-10 flex flex-wrap gap-3">
              {relatedLinks.map((link: { label: string; href: string }) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                  >
                    {link.label}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </div>
  );
}
