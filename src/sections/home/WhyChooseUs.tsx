import { Container, SectionHeading } from "@/components/ui/Container";

const pillars = [
  {
    title: "Pan-India & Destination Ready",
    copy: "Weddings shot across every region of India, plus destination coverage internationally — travel is never a constraint.",
  },
  {
    title: "Cinema-Grade Equipment",
    copy: "Full-frame cameras, cinema lenses, and stabilized rigs — built for low light and long days.",
  },
  {
    title: "One Point of Contact",
    copy: "Krish personally shoots and edits every wedding film — no handoffs, no outsourcing.",
  },
  {
    title: "Delivered On Time",
    copy: "Highlight films in weeks, not months, with a clear delivery timeline set at booking.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-ink py-24 text-paper md:py-32">
      <Container>
        <SectionHeading eyebrow="Why Choose Us" title="Built on Trust" tagline="Trusted with life's finest moments" />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <div key={pillar.title}>
              <span className="font-display text-3xl text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg">{pillar.title}</h3>
              <p className="mt-2 text-sm text-paper/60">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
