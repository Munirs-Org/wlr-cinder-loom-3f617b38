import type { Metadata } from "next";
import DenimHero from "../components/denim-hero";
import DenimCategoryGrid from "../components/denim-category-grid";
import DenimRuledDenimGuide from "../components/denim-ruled-denim-guide";
import DenimShopCta from "../components/denim-shop-cta";

export const metadata: Metadata = {
  title: "Denim Jackets And Overshirts by Cinder & Loom - HQ",
  description:
    "Discover denim jackets and overshirts with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Call us now.",
};

export default function DenimPage() {
  return (
    <>
      <DenimHero />
      <DenimCategoryGrid />
      <DenimRuledDenimGuide />
      <DenimShopCta />
    </>
  );
}
