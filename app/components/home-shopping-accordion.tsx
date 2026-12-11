import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "fit",
    question: "How do heavyweight tees and oversized hoodies fit?",
    answer:
      "Heavyweight graphic tees are cut with a relaxed body and a slightly dropped shoulder, so they read true to size for a classic fit and one size up for an oversized look. Oversized hoodies are already drafted generous through the chest and sleeve, so most people take their usual size. Each product page lists measurements so you can compare against a piece you already own.",
  },
  {
    id: "wash",
    question: "How should I wash acid-wash tees and denim layers?",
    answer:
      "Turn acid-wash tees inside out, wash cold, and hang dry to keep the contrast finish crisp. Washed denim jackets and denim overshirts can go in a cold, gentle cycle with like colors, but skip the dryer so the fabric keeps its shape. A little fading over time is part of the character of both finishes.",
  },
  {
    id: "ordering",
    question: "What happens after I place an order?",
    answer:
      "You will get an order confirmation right away and a shipping notice once your pieces leave our Los Angeles, CA fulfillment side of the store. If you are unsure about sizing or want help choosing between two layers, send us a note through the contact page before you check out and we will walk you through the fit.",
  },
];

export default function HomeShoppingAccordion() {
  return (
    <section
      id="fit-wash-ordering"
      aria-labelledby="fit-wash-ordering-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-8">
          <div className="md:border-r md:border-border md:pr-8">
            <p className="font-plex-sans font-semibold text-xs uppercase tracking-widest text-primary">
              Fit, Wash &amp; Ordering
            </p>
            <h2
              id="fit-wash-ordering-heading"
              className="mt-3 font-newsreader font-normal text-4xl md:text-5xl leading-tight text-foreground"
            >
              Fit, Wash &amp; Ordering
            </h2>
            <p className="mt-4 font-plex-sans font-normal text-base leading-relaxed text-foreground/70">
              What to consider before you shop.
            </p>
            <Link
              href="/faq"
              data-track-label="home_faq_view_all"
              className="mt-6 inline-flex items-center gap-1.5 font-plex-sans text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              View all FAQs
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="border-t border-border">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-border"
                >
                  <AccordionTrigger
                    data-track-label={`faq_${index}`}
                    className="min-w-0 py-5 text-left font-plex-sans text-base font-semibold text-foreground hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 font-plex-sans font-normal text-base leading-relaxed text-foreground/70">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
