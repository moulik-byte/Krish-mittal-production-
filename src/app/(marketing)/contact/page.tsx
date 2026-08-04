import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Enquire about wedding photography, films, and shoots with Krish Mittal.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Tell Us About Your Day" tagline="Let's write your story together" />
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>

        <div className="lg:pl-8 lg:border-l lg:border-ink/10">
          <h3 className="font-display text-xl">Reach Us Directly</h3>
          <div className="mt-6 grid gap-4 text-sm">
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
              Studio Location — Google Maps
            </a>
          </div>

          {/* Embed a Google Map iframe here once the studio address is confirmed */}
          <div className="mt-8 aspect-video w-full bg-ink/10" />
        </div>
      </Container>
    </section>
  );
}
