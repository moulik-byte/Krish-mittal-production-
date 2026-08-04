import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Krish Mittal",
  description:
    "The story, experience, equipment, and team behind Krish Mittal's wedding photography and cinematography studio.",
  path: "/about",
});

const achievements = [
  "500+ weddings shot across India",
  "Featured on leading wedding photography platforms",
  "Trusted by luxury venues and wedding planners",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-beige/40 py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="About" title="The Story So Far" tagline="The heart behind the lens" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">
            Krish Mittal started shooting weddings over a decade ago with a single camera and a
            belief that the best moments are the ones nobody poses for. That belief still shapes
            every wedding, film, and campaign the studio takes on today.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <Container className="grid gap-14 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl">Experience</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              A decade of weddings, brand campaigns, and editorial shoots across India and
              international destinations, working with families, planners, and vendors of every
              scale.
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl">Equipment</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Full-frame mirrorless bodies, cinema-grade lenses, stabilized gimbals, and drone
              coverage — chosen for how they perform in low light on long wedding days.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <Container>
          <h3 className="font-display text-2xl">Achievements</h3>
          <ul className="mt-6 grid gap-3 text-sm text-paper/80 md:grid-cols-3">
            {achievements.map((item) => (
              <li key={item} className="border-t border-gold-soft pt-3">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <Container>
          <h3 className="font-display text-2xl">Team</h3>
          <p className="mt-4 max-w-xl text-sm text-ink/70">
            A small, senior crew of photographers, cinematographers, and editors — team profiles
            to be added with photography from `public/images/team`.
          </p>
        </Container>
      </section>
    </>
  );
}
