import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogGuideBento from "../components/blog-guide-bento";
import BlogRuledComparison from "../components/blog-ruled-comparison";
import BlogShoppingSelector from "../components/blog-shopping-selector";

export const metadata: Metadata = {
  title: "Streetwear Blog by Cinder & Loom - Official Site",
  description:
    "Discover streetwear blog with Cinder & Loom. Featuring verified standards and dedicated client care in Los Angeles. Get your custom quote now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGuideBento />
      <BlogRuledComparison />
      <BlogShoppingSelector />
    
      <section data-wlr-cpt-hub-feed="blog" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="blog" limit={24} />
      </section>
</>
  );
}
