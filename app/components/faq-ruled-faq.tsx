import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const faqs = [
  {
    id: "sizing",
    question: "How do I choose the right size in oversized cuts?",
    answer:
      "Our oversized tees and hoodies are cut with a boxy body and dropped shoulder. If you want the intended drape, take your regular size. For a closer fit, size down one. Each product page lists the measurements that matter most for that piece, and our fit guide walks through comparing a favorite tee at home against those numbers.",
  },
  {
    id: "acid-wash",
    question: "Is acid wash the same on every garment?",
    answer:
      "No. Acid washing is done in small batches, so the pattern and contrast vary from piece to piece and between colorways. Heavyweight graphic tees get a lighter, more even fade, while our acid-wash shirts lean into stronger mottling. Treat the variation as part of the garment rather than a defect.",
  },
  {
    id: "weight",
    question: "What does heavyweight fabric actually feel like?",
    answer:
      "Heavyweight cotton holds its shape through the shoulders and hem instead of clinging or draping softly. It feels substantial in hand, breaks in over the first few washes, and layers cleanly under a denim jacket or overshirt without bunching at the chest.",
  },
  {
    id: "care",
    question: "How should I wash these pieces?",
    answer:
      "Wash inside out in cold water and hang dry whenever possible. Skip high-heat drying on acid-wash and graphic pieces to protect the finish and print. Denim jackets and overshirts need far less frequent washing than tees; spot clean between wears.",
  },
  {
    id: "ordering",
    question: "Where can I get help before I order?",
    answer:
      "If you are torn between two sizes or two washes, send us your question through the contact page and we will help you compare the pieces side by side. You can also browse the shop to see how each category is specified before deciding.",
  },
];

export default function FaqRuledFaq() {
  return (
    <section
      id="shopping-questions"
      aria-labelledby="shopping-questions-heading"
      className="w-full bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 max-md:grid-cols-1 max-md:gap-6">
          <h2
            id="shopping-questions-heading"
            className="col-span-12 font-newsreader text-[clamp(2rem,4.25vw,3.5rem)] font-normal leading-tight text-foreground md:col-span-12"
          >
            Explore Streetwear FAQ
          </h2>
          <div className="col-span-12 md:col-start-3 md:col-span-8">
            <Accordion
              type="multiple"
              defaultValue={["sizing"]}
              className="w-full border-t border-border"
            >
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-b border-border"
                >
                  <h3 className="min-w-0">
                    <AccordionTrigger
                      id={`faq-trigger-${faq.id}`}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="min-w-0 items-start gap-4 py-5 text-left font-plex-sans text-base font-medium leading-snug text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background [&>svg]:mt-1 [&>svg]:shrink-0"
                    >
                      <span className="min-w-0">{faq.question}</span>
                    </AccordionTrigger>
                  </h3>
                  <AccordionContent
                    id={`faq-panel-${faq.id}`}
                    aria-labelledby={`faq-trigger-${faq.id}`}
                    className="pb-6"
                  >
                    <p className="max-w-[65ch] font-plex-sans text-base font-normal leading-relaxed text-foreground/80">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-8 font-plex-sans text-sm leading-relaxed text-foreground/70">
              Still deciding?{" "}
              <Link
                href="/contact"
                data-track-label="faq_contact_link"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Ask us a sizing or wash question
              </Link>{" "}
              or{" "}
              <Link
                href="/shop"
                data-track-label="faq_shop_link"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                browse the full collection
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
