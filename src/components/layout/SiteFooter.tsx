import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl">{siteConfig.name}</p>
            <p className="font-script mt-1 text-lg text-gold">Framing forever, one moment at a time</p>
            <p className="mt-3 max-w-xs text-sm text-paper/70">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-paper/80 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm text-paper/80">
            <a href={siteConfig.contact.whatsapp} className="hover:text-gold">
              WhatsApp
            </a>
            <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-gold">
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold">
              {siteConfig.contact.email}
            </a>
            <a href={siteConfig.contact.instagram} className="hover:text-gold">
              Instagram
            </a>
            <a href={siteConfig.contact.mapsUrl} className="hover:text-gold">
              Find us on Google Maps
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-paper/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Wedding &amp; Cinematography Photography</p>
        </div>
      </div>
    </footer>
  );
}
