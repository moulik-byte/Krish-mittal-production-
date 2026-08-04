import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function ContactCTA() {
  return (
    <section className="bg-ink py-24 text-center text-paper md:py-32">
      <Container>
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Let&apos;s Talk</p>
        <h2 className="font-display mx-auto mt-4 max-w-2xl text-3xl md:text-5xl">
          Have a date in mind? Let&apos;s make it unforgettable.
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact" variant="primary" className="bg-paper text-ink border-paper hover:bg-transparent hover:text-paper">
            Enquire Now
          </Button>
          <Button
            href={siteConfig.contact.whatsapp}
            variant="secondary"
            className="border-paper/60 text-paper hover:border-gold hover:text-gold"
          >
            Message on WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
