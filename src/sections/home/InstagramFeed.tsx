import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function InstagramFeed() {
  return (
    <section className="bg-beige/40 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Instagram" title="@krishmittal" tagline="Life, one frame at a time" align="center" />

        {/* Wire to Instagram Graph API or a service like SnapWidget/Behold for the live feed */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square bg-ink/10" />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-ink/70">
            Want to see more? Follow Krish Mittal on Instagram.
          </p>
          <Button href={siteConfig.contact.instagram} variant="primary">
            Follow on Instagram
          </Button>
        </div>
      </Container>
    </section>
  );
}
