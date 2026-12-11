import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutApparelStoryBento from "../components/about-apparel-story-bento";
import AboutRuledShoppingGuide from "../components/about-ruled-shopping-guide";
import AboutCollectionCta from "../components/about-collection-cta";

export const metadata: Metadata = {
  title: "Cinder & Loom: About Cinder & Loom (Official Site)",
  description:
    "Discover about cinder & loom with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Request a quote now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutApparelStoryBento />
      <AboutRuledShoppingGuide />
      <AboutCollectionCta />
    </>
  );
}
