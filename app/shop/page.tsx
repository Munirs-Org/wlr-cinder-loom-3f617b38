import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import ShopHero from "../components/shop-hero";
import ShopCollectionBento from "../components/shop-collection-bento";
import ShopRuledProductPicker from "../components/shop-ruled-product-picker";
import ShopOrderHelpCta from "../components/shop-order-help-cta";

export const metadata: Metadata = {
  title: "Streetwear Shop by Cinder & Loom - Official Site",
  description:
    "Discover streetwear shop with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Get your custom quote now.",
};

export default function ShopPage() {
  return (
    <>
      <ShopHero />
      <ShopCollectionBento />
      <ShopRuledProductPicker />
      
      <section data-wlr-cpt-hub-feed="products" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="products" limit={24} />
      </section>
<ShopOrderHelpCta />
    </>
  );
}
