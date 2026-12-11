"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { siteConfig } from "../../site-config";

const links = [
  ["Shop", "/shop"], ["Blog", "/blog"], ["About", "/about"],
  ["Tees And Hoodies", "/tees-and-hoodies"], ["Denim", "/denim"],
  ["Fit And Order Help", "/fit-and-order-help"],
] as const;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

export default function SiteHeader({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const pathname = usePathname();
  const drawer = useId();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("wlr_store_cart_v1") ?? "null");
        const items = Array.isArray(cart) ? cart : cart?.items;
        setCount(Array.isArray(items) ? items.reduce((total, item) => {
          const quantity = Number(item?.quantity ?? item?.qty ?? 1);
          return total + (Number.isFinite(quantity) ? Math.max(0, Math.floor(quantity)) : 0);
        }, 0) : 0);
      } catch { setCount(0); }
    };
    sync();
    window.addEventListener("wlr:cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("wlr:cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const navLinks = links.map(([label, href]) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={() => setOpen(false)} className={`whitespace-nowrap py-2 underline-offset-4 hover:underline aria-[current=page]:underline ${focus}`}>
      {label}
    </Link>
  ));

  return (
    <header className={`sticky top-0 z-50 isolate [transform:translateZ(0)] wlr-bg-editorial-rules border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)] ${className}`}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-10 xl:px-14">
        <Link href="/" aria-label="Cinder & Loom" data-track-label="logo" onClick={() => setOpen(false)} className={`min-w-0 shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt="Cinder & Loom" loading="eager" decoding="sync" className="h-11 w-auto max-w-[240px] object-contain sm:h-14 sm:max-w-[320px]" />
          <span className="sr-only">Cinder &amp; Loom</span>
        </Link>
        <nav aria-label="Primary" className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm lg:flex">
          {navLinks}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link href="/shop" data-track-label="header_shop_collection" className={`hidden shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:underline sm:inline-flex ${focus}`}>
            Shop the Collection
          </Link>
          <button type="button" aria-label="Open shopping cart" data-track-label="header_open_cart" onClick={() => { setOpen(false); window.dispatchEvent(new CustomEvent("wlr:cart-open")); }} className={`relative grid size-11 place-items-center rounded-full hover:bg-[var(--color-surface-alt)] ${focus}`}>
            <ShoppingBag size={20} aria-hidden="true" />
            {count > 0 && <span aria-hidden="true" className="absolute right-0 top-0 min-w-5 rounded-full bg-[var(--primary)] px-1 text-xs leading-5 tabular-nums text-[var(--primary-foreground)]">{count}</span>}
          </button>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls={drawer} onClick={() => setOpen(!open)} className={`grid size-11 place-items-center rounded-full hover:bg-[var(--color-surface-alt)] lg:hidden ${focus}`}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id={drawer} hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-auto border-b border-[var(--color-border)] bg-[var(--color-background)] lg:hidden" onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          document.querySelector<HTMLButtonElement>(`button[aria-controls='${drawer}']`)?.focus();
        }
      }}>
        <nav aria-label="Mobile primary" className="grid gap-1 px-6 py-4">{navLinks}</nav>
      </div>
    </header>
  );
}
