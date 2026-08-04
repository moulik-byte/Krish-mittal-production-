import { Container, SectionHeading } from "@/components/ui/Container";
import { services } from "@/lib/site-config";

export function Services() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Services" title="What We Shoot" tagline="Crafted for every kind of celebration" align="center" />

        <div className="mt-14 grid gap-px overflow-hidden border border-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.slug}
              className="group border-ink/10 bg-paper p-8 transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <h3 className="font-display text-xl">{service.label}</h3>
              <p className="mt-3 text-sm text-ink/60 group-hover:text-paper/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
