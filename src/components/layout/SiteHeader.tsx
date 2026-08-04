import Link from "next/link";
import Image from "next/image";
import { navLinks, siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logos/krish-mittal-logo.png"
            alt=""
            width={1600}
            height={735}
            priority
            className="h-10 w-auto md:h-12"
          />
          <span className="font-display hidden text-xl leading-tight text-ink sm:block md:text-2xl">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.12em] text-ink/80 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="primary">
            Enquire
          </Button>
        </div>

        {/* Mobile nav trigger — wire up to a drawer component in Phase 1 build-out */}
        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex flex-col gap-1.5 md:hidden"
        >
          <span className="block h-px w-6 bg-ink" />
          <span className="block h-px w-6 bg-ink" />
        </button>
      </div>
    </header>
  );
}
