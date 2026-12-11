"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface CartItem {
  slug: string;
  title: string;
  price: number;
  currency: string;
  image?: string | null;
  quantity: number;
}

const CART_STORAGE_KEY = "wlr_store_cart_v1";

/** ANALYTICS-FW-1 F6: GA4 e-commerce via the site's framework tracker (exposed by AnalyticsProvider). */
function trackCommerce(event: string, data: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const lead = (window as unknown as { __wlrLead?: { ecommerce?: (e: string, d: Record<string, unknown>) => void } }).__wlrLead;
  if (lead && typeof lead.ecommerce === "function") lead.ecommerce(event, data);
}

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function ProductPurchaseActions({
  slug,
  title,
  price,
  currency = "USD",
  image,
  inStock = true,
  addToCartLabel = "Add to Cart",
}: {
  slug: string;
  title: string;
  price: number;
  currency?: string;
  image?: string | null;
  inStock?: boolean;
  addToCartLabel?: string;
}) {
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const sync = () => setCart(readStoredCart());
    sync();
    window.addEventListener("wlr:cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("wlr:cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const fmt = (amount: number, cur = currency) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur || "USD" }).format(amount);

  const handleAddToCart = () => {
    const ev = new CustomEvent("wlr:cart-add", {
      cancelable: true,
      detail: { slug, title, price, currency, image, quantity: qty },
    });
    window.dispatchEvent(ev);
    if (!ev.defaultPrevented) {
      const current = readStoredCart();
      const existing = current.find((item) => item.slug === slug);
      const next = existing
        ? current.map((item) =>
            item.slug === slug ? { ...item, quantity: item.quantity + qty, price, title, image } : item,
          )
        : [...current, { slug, title, price, currency, image, quantity: qty }];
      writeStoredCart(next);
      setCart(next);
      setDrawerOpen(true);
      trackCommerce("add_to_cart", { currency, items: [{ item_id: slug, item_name: title, ...(price > 0 ? { price } : {}), quantity: qty }] });
    }
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  const updateItemQty = (targetSlug: string, delta: number) => {
    const line = cart.find((item) => item.slug === targetSlug);
    if (line && delta !== 0) {
      trackCommerce(delta > 0 ? "add_to_cart" : "remove_from_cart", { currency: line.currency || currency, items: [{ item_id: line.slug, item_name: line.title, ...(line.price > 0 ? { price: line.price } : {}), quantity: Math.abs(delta) }] });
    }
    const next = cart
      .map((item) =>
        item.slug === targetSlug ? { ...item, quantity: item.quantity + delta } : item,
      )
      .filter((item) => item.quantity > 0);
    writeStoredCart(next);
    setCart(next);
  };

  const removeItem = (targetSlug: string) => {
    const line = cart.find((item) => item.slug === targetSlug);
    if (line) {
      trackCommerce("remove_from_cart", { currency: line.currency || currency, items: [{ item_id: line.slug, item_name: line.title, ...(line.price > 0 ? { price: line.price } : {}), quantity: line.quantity }] });
    }
    const next = cart.filter((item) => item.slug !== targetSlug);
    writeStoredCart(next);
    setCart(next);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const orderSummaryQuery = encodeURIComponent(
    cart.map((item) => `${item.title} x${item.quantity} (${fmt(item.price * item.quantity, item.currency)})`).join(", "),
  );

  return (
    <div className="space-y-4 pt-2">
      {/* ANALYTICS-FW-1 F6 (§18.2): view_item once per product page view */}
      <script
        type="application/json"
        data-ecommerce-page
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ event: "view_item", currency, items: [{ item_id: slug, item_name: title, ...(price > 0 ? { price } : {}) }] }) }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center rounded-lg border border-border bg-card">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-12 w-10 inline-flex items-center justify-center text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-l-lg"
          >
            −
          </button>
          <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-foreground">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="h-12 w-10 inline-flex items-center justify-center text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-r-lg"
          >
            +
          </button>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={handleAddToCart}
          className="flex-1 min-w-[180px] inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 h-12 px-6 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          {justAdded ? "Added to Cart" : addToCartLabel}
        </button>

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("wlr:open-quote", {
                detail: { item: title, model: title, price, currency, slug, mode: "reserve" },
              }),
            )
          }
          className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors border border-border bg-card hover:bg-muted text-foreground h-12 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Reserve Now
        </button>

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("wlr:open-quote", {
                detail: { item: title, model: title, price, currency, slug, mode: "quote" },
              }),
            )
          }
          className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors border border-border bg-background hover:bg-muted text-foreground h-12 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
        >
          Request Custom Quote
        </button>
      </div>

      {totalCount > 0 && (
        <button
          type="button"
          onClick={() => {
            const ev = new CustomEvent("wlr:cart-open", { cancelable: true });
            window.dispatchEvent(ev);
            if (!ev.defaultPrevented) {
              setDrawerOpen(true);
            }
          }}
          className="text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          View Cart ({totalCount} {totalCount === 1 ? "item" : "items"} · {fmt(subtotal)})
        </button>
      )}

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
        >
          <div className="relative flex h-full w-full max-w-md flex-col bg-background text-foreground shadow-2xl border-l border-border">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-lg font-bold tracking-tight">
                Your Cart ({totalCount})
              </h2>
              <button
                type="button"
                aria-label="Close shopping cart"
                onClick={() => setDrawerOpen(false)}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <p className="text-sm text-muted-foreground py-8 text-center">
                  Your cart is currently empty.
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-start gap-4 rounded-xl border border-border bg-card p-3"
                  >
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="sync"
                        className="h-16 w-16 rounded-lg object-cover shrink-0 border border-border"
                      />
                    ) : null}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-semibold text-sm text-foreground truncate">{item.title}</p>
                      <p className="text-sm font-medium tabular-nums text-muted-foreground">
                        {fmt(item.price, item.currency)}
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.title} quantity`}
                          onClick={() => updateItemQty(item.slug, -1)}
                          className="h-7 w-7 rounded border border-border text-xs font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          −
                        </button>
                        <span className="text-xs font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.title} quantity`}
                          onClick={() => updateItemQty(item.slug, 1)}
                          className="h-7 w-7 rounded border border-border text-xs font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          className="ml-auto text-xs text-muted-foreground hover:text-foreground underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-border px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-base font-bold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{fmt(subtotal)}</span>
                </div>
                <Link
                  href={`/contact?order=${orderSummaryQuery}`}
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                >
                  Proceed to Reservation Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
