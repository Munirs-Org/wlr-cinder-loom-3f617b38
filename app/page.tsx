import type { Metadata } from "next";
import HomeHero from "./components/home-hero";
import HomeRuledCategoryIndex from "./components/home-ruled-category-index";
import HomeApparelBento from "./components/home-apparel-bento";
import HomeRuledClothGuide from "./components/home-ruled-cloth-guide";
import HomeShoppingAccordion from "./components/home-shopping-accordion";
import HomeShoppingCta from "./components/home-shopping-cta";

export const metadata: Metadata = {
  title: "Streetwear | Cinder & Loom Official Guide Overview",
  description:
    "Discover streetwear with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Request your custom quote now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeRuledCategoryIndex />
      <HomeApparelBento />
      <HomeRuledClothGuide />
      <HomeShoppingAccordion />
      <HomeShoppingCta />
    </>
  );
}
