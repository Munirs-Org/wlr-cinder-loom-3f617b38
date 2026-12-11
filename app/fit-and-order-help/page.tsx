import type { Metadata } from "next";
import FitAndOrderHelpHero from "../components/fit-and-order-help-hero";
import FitAndOrderHelpRuledFitGuide from "../components/fit-and-order-help-ruled-fit-guide";
import FitAndOrderHelpApparelDetailBento from "../components/fit-and-order-help-apparel-detail-bento";
import FitAndOrderHelpRuledOrderCheck from "../components/fit-and-order-help-ruled-order-check";
import FitAndOrderHelpCollectionNextStep from "../components/fit-and-order-help-collection-next-step";

export const metadata: Metadata = {
  title: "Cinder & Loom | Streetwear Fit And Order Help (HQ)",
  description:
    "Discover streetwear fit and order help with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Call us now.",
};

export default function FitAndOrderHelpPage() {
  return (
    <>
      <FitAndOrderHelpHero />
      <FitAndOrderHelpRuledFitGuide />
      <FitAndOrderHelpApparelDetailBento />
      <FitAndOrderHelpRuledOrderCheck />
      <FitAndOrderHelpCollectionNextStep />
    </>
  );
}
