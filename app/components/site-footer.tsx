import Link from "next/link";
import { siteConfig } from "../../site-config";

const columns = [
  { title: "Shop", links: [{ label: "All Products", href: "/shop" }] },
  { title: "Resources", links: [
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Tees & Hoodies", href: "/tees-and-hoodies" },
    { label: "Denim", href: "/denim" },
    { label: "Fit & Order Help", href: "/fit-and-order-help" },
  ] },
  { title: "Company", links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] },
];

export default function SiteFooter({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const { contact, legal } = siteConfig.footer;
  const configuredAreas = contact?.serviceAreas;
  const areas = typeof configuredAreas === "string" ? [configuredAreas] : configuredAreas;
  const copyright = typeof legal === "string" && legal.trim() ? legal : "© 2026 Cinder & Loom. All rights reserved.";
  const linkClass = "underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <footer className={`wlr-bg-editorial-rules border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 xl:px-16">
        <div className="grid gap-x-10 gap-y-8 py-9 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:py-11">
          <div className="text-[color:color-mix(in_srgb,var(--color-foreground)_78%,var(--color-surface))]">
            <Link href="/" data-track-label="logo" aria-label="Cinder & Loom" className={`inline-block ${linkClass}`}>
              <img src="/assets/brand/logo.png" alt="Cinder & Loom" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
              <span className="sr-only">Cinder &amp; Loom</span>
            </Link>
            {siteConfig.footer.tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.footer.tagline}</p> : null}
            {contact?.email || contact?.phone || contact?.address || contact?.hours ? (
              <address className="mt-4 grid gap-1 break-words text-sm not-italic leading-relaxed">
                {contact?.email ? <a className={linkClass} href={`mailto:${contact.email}`}>{contact.email}</a> : null}
                {contact?.phone ? <a className={linkClass} href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} data-track-label="phone_call">{contact.phone}</a> : null}
                {contact?.address ? <p className="whitespace-pre-line">{contact.address}</p> : null}
                {contact?.hours ? <p className="whitespace-pre-line">{contact.hours}</p> : null}
              </address>
            ) : null}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-1 gap-6 min-[390px]:grid-cols-2 lg:grid-cols-3">
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h2 className="mb-2 text-base font-semibold">{title}</h2>
                <ul className="space-y-1 text-sm">
                  {links.map(({ label, href }) => <li key={href}><Link href={href} className={`inline-block py-1 ${linkClass}`}>{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--color-border)] py-5 text-center text-sm">
          {(areas?.length ? areas : ["Los Angeles, CA"]).map((area) => <p key={area}>{area}</p>)}
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
