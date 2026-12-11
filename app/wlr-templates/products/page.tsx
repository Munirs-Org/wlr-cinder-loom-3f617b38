import type { Metadata } from "next";
import WlrTemplatesProductsHero from "../../components/wlr-templates-products-hero";
import WlrTemplatesProductsProductShopping from "../../components/wlr-templates-products-product-shopping";
import WlrTemplatesProductsProductFaq from "../../components/wlr-templates-products-product-faq";
import WlrTemplatesProductsCta from "../../components/wlr-templates-products-cta";

export const metadata: Metadata = {
  title: "Wlr Templates/Products by Cinder & Loom - Overview",
  description:
    "Discover wlr templates/products with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Call our team now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesProductsPage() {
  return (
    <>
      <WlrTemplatesProductsHero />
      <WlrTemplatesProductsProductShopping />
      <WlrTemplatesProductsProductFaq />
      <WlrTemplatesProductsCta />
    </>
  );
}
