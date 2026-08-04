import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const preview = [
  {
    name: "Ananya & Rohit",
    quote:
      "Krish captured moments we didn't even know were happening. The film still makes us cry.",
  },
  {
    name: "Meher & Kabir",
    quote: "Calm, unobtrusive, and completely in control of the day. Every photo felt effortless.",
  },
  {
    name: "Studio Aara (Brand Shoot)",
    quote: "Delivered a full campaign shoot ahead of schedule with a genuinely premium look.",
  },
];

export function TestimonialsPreview() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="In Their Words" tagline="Love, in their own words" align="center" />

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {preview.map((t) => (
            <blockquote key={t.name} className="border-t border-gold-soft pt-6">
              <p className="font-display text-lg italic text-ink/90">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-xs uppercase tracking-[0.15em] text-ink/50">
                {t.name}
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/testimonials" variant="ghost">
            Read All Testimonials →
          </Button>
        </div>
      </Container>
    </section>
  );
}
