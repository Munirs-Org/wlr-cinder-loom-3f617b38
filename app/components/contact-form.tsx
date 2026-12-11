"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { submitLeadForm } from "@/lib/analytics/lead-form";

const supportLinks = [
  {
    label: "Fit and order help",
    description: "Sizing, wash care, and ordering guidance before you check out.",
    href: "/fit-and-order-help",
  },
  {
    label: "Streetwear FAQ",
    description: "Answers to the questions we hear most about fit and fabric.",
    href: "/faq",
  },
  {
    label: "Shop the collection",
    description: "Browse tees, hoodies, and denim layers currently in stock.",
    href: "/shop",
  },
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [prefill, setPrefill] = useState({ item: "", order: "", subject: "" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setPrefill({
      item: params.get("item") ?? "",
      order: params.get("order") ?? "",
      subject: params.get("subject") ?? "",
    });
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const outcome = await submitLeadForm(e.currentTarget);
    if (outcome === "success" || outcome === "spam") {
      setStatus("success");
    } else if (outcome === "error") {
      setStatus("error");
    } else {
      setStatus("idle");
    }
  }

  return (
    <section
      id="contact-form"
      data-analytics-section="contact-form"
      aria-labelledby="contact-form-heading"
      className="wlr-bg-editorial-rules w-full bg-surface py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="contact-form-heading"
          className="font-newsreader text-[clamp(1.875rem,4vw,3.5rem)] font-normal leading-tight tracking-tight text-foreground"
        >
          Contact Cinder &amp; Loom Directly
        </h2>
        <p className="mt-3 max-w-[65ch] font-plex-sans text-base font-normal leading-relaxed text-foreground/80">
          Tell us what you need help with. If you have an order number, include it in the form.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 border border-border bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-0">
          {/* Form first in mobile reading order */}
          <div className="min-w-0 p-6 md:p-10 lg:order-2 lg:border-l lg:border-border">
            <form
              id="contact-inquiry-form"
              aria-label="Contact Cinder & Loom"
              data-attribute="contact"
              data-wlr-lead-handled
              noValidate
              aria-busy={status === "sending"}
              onSubmit={handleSubmit}
              className="relative grid grid-cols-1 gap-5"
            >
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-plex-sans text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full rounded-md border border-border bg-surface px-3 py-2.5 font-plex-sans text-base text-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-plex-sans text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-md border border-border bg-surface px-3 py-2.5 font-plex-sans text-base text-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-topic" className="mb-1.5 block font-plex-sans text-sm font-medium text-foreground">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    defaultValue={prefill.subject || "Order question"}
                    className="w-full rounded-md border border-border bg-surface px-3 py-2.5 font-plex-sans text-base text-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>Order question</option>
                    <option>Sizing and fit</option>
                    <option>Product details</option>
                    <option>Shipping and returns</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-order" className="mb-1.5 block font-plex-sans text-sm font-medium text-foreground">
                    Order number <span className="font-normal text-foreground/60">(optional)</span>
                  </label>
                  <input
                    id="contact-order"
                    name="order"
                    type="text"
                    inputMode="numeric"
                    defaultValue={prefill.order}
                    className="w-full rounded-md border border-border bg-surface px-3 py-2.5 font-plex-sans text-base tabular-nums text-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block font-plex-sans text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  defaultValue={prefill.item ? `Question about: ${prefill.item}` : ""}
                  className="w-full resize-y rounded-md border border-border bg-surface px-3 py-2.5 font-plex-sans text-base text-foreground focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  data-track-label="contact_submit"
                  className="whitespace-nowrap rounded-lg bg-primary px-6 py-3 font-plex-sans text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                <p aria-live="polite" className="min-w-0 font-plex-sans text-sm text-foreground/70">
                  {status === "sending" && "Sending…"}
                  {status === "success" && "Thanks, your message is on its way. We will reply by email."}
                  {status === "error" && "Something went wrong sending your message. Please try again."}
                </p>
              </div>
            </form>
          </div>

          {/* Support rail */}
          <div className="min-w-0 p-6 md:p-10 lg:order-1">
            <p className="font-plex-sans text-xs font-medium uppercase tracking-wider text-foreground/60">
              Self-service
            </p>
            <ul className="mt-4 divide-y divide-border">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-track-action="service_click"
                    data-track-label={`service_${link.href.replace(/\//g, "")}`}
                    className="group block py-4 focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="block font-plex-sans text-base font-semibold text-foreground group-hover:text-primary">
                      {link.label}
                    </span>
                    <span className="mt-1 block font-plex-sans text-sm leading-relaxed text-foreground/70">
                      {link.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-4 font-plex-sans text-sm leading-relaxed text-foreground/70">
              Serving Los Angeles, CA and shoppers nationwide through our online store.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
