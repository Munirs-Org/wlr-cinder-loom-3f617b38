/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Cinder & Loom",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Shop","href":"/shop"},{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Tees And Hoodies","href":"/tees-and-hoodies"},{"label":"Denim","href":"/denim"},{"label":"Fit And Order Help","href":"/fit-and-order-help"}] },
    cta: {"label":"Shop the Collection","href":"/shop","action":"navigate","target":"/shop","variant":"pill"},
    headerBackground: "#fafaf7",
    navAlignment: "center",
    showCart: true,
  },
  footer: {
    siteName: "Cinder & Loom",
    columns: [{"title":"Shop","links":[{"label":"All Products","href":"/shop"}]},{"title":"Resources","links":[{"label":"Blog","href":"/blog"},{"label":"FAQ","href":"/faq"},{"label":"Tees And Hoodies","href":"/tees-and-hoodies"},{"label":"Denim","href":"/denim"},{"label":"Fit And Order Help","href":"/fit-and-order-help"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Online streetwear and contemporary apparel store selling heavyweight graphic and oversized t-shirts, acid-wash tees and shirts, pullover and zip hoodies, selvedge and washed denim jackets, and…",
    contact: {"serviceAreas":["Los Angeles, CA"]},
    legal: "© 2026 Cinder & Loom. All rights reserved.",
  },
};
