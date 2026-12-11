import type { Metadata } from "next";
import FaqHero from "../components/faq-hero";
import FaqRuledProofStrip from "../components/faq-ruled-proof-strip";
import FaqRuledFaq from "../components/faq-ruled-faq";
import FaqCta from "../components/faq-cta";

export const metadata: Metadata = {
  title: "Streetwear FAQ by Cinder & Loom - Official Site",
  description:
    "Discover streetwear faq with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Get your custom quote now.",
};

export default function FaqPage() {
  return (
    <>
      <FaqHero />
      <FaqRuledProofStrip />
      <FaqRuledFaq />
      <FaqCta />
    </>
  );
}
