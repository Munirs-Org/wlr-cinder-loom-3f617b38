import type { Metadata } from "next";
import TeesAndHoodiesHero from "../components/tees-and-hoodies-hero";
import TeesAndHoodiesCollectionBento from "../components/tees-and-hoodies-collection-bento";
import TeesAndHoodiesRuledFitGuide from "../components/tees-and-hoodies-ruled-fit-guide";
import TeesAndHoodiesCompactShoppingBand from "../components/tees-and-hoodies-compact-shopping-band";

export const metadata: Metadata = {
  title: "Heavyweight Streetwear Tees by Cinder & Loom - Hub",
  description:
    "Discover heavyweight streetwear tees with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Call us now.",
};

export default function TeesAndHoodiesPage() {
  return (
    <>
      <TeesAndHoodiesHero />
      <TeesAndHoodiesCollectionBento />
      <TeesAndHoodiesRuledFitGuide />
      <TeesAndHoodiesCompactShoppingBand />
    </>
  );
}
