import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do heavyweight graphic tees fit compared to standard tees?",
    a: "Our heavyweight graphic tees are cut with a relaxed, boxy body and a slightly dropped shoulder. If you prefer a classic fit, we recommend staying with your usual size; for the oversized look shown in the product photos, size up one.",
  },
  {
    q: "What does the acid-wash finish feel like?",
    a: "Acid-wash tees and shirts are washed for a soft, broken-in hand feel with subtle tonal variation. Each piece takes the wash a little differently, so no two finishes are exactly alike.",
  },
  {
    q: "Are the hoodies pullover or zip styles?",
    a: "Both. The collection includes heavyweight pullover hoodies as well as zip-up fleece hoodies, each listed on its own product page with fabric weight and closure details.",
  },
  {
    q: "How should I care for washed denim jackets and overshirts?",
    a: "Wash cold inside out and hang dry to preserve the wash and shape of selvedge and washed denim layers. Avoid high-heat drying, which can shrink the fit.",
  },
  {
    q: "Can I get sizing help before I order?",
    a: "Yes. Our fit and order help page walks through measurements, cut notes, and layering guidance for every category, and our contact form is open if you still have questions.",
  },
];

export default function WlrTemplatesProductsProductFaq() {
  return (
    <section
      id="product-questions"
      aria-labelledby="product-questions-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div>
            <p className="font-plex-sans text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              Product Questions
            </p>
            <h2
              id="product-questions-heading"
              className="font-newsreader mt-3 text-3xl font-medium leading-tight text-[var(--color-foreground)]"
            >
              Product Questions
            </h2>
            <p className="font-plex-sans mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
              Check the fit, finish, and care details before ordering.
            </p>
            <Link
              href="/fit-and-order-help"
              data-track-label="faq_fit_and_order_help"
              className="font-plex-sans mt-6 inline-flex items-center rounded-[8px] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
            >
              Fit and Order Help
            </Link>
          </div>

          <div className="border-t border-[var(--color-border)]">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-[var(--color-border)]"
                >
                  <AccordionTrigger className="font-plex-sans py-5 text-left text-base font-medium text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-plex-sans pb-5 text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="pt-5">
              <Link
                href="/faq"
                data-track-label="faq_view_all"
                className="font-plex-sans inline-flex items-center gap-1 text-sm font-medium text-[var(--color-foreground)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                View all FAQs →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
