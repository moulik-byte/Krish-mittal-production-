import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Testimonials",
  description: "Google reviews, client testimonials, and video testimonials for Krish Mittal.",
  path: "/testimonials",
});

const clientReviews = [
  { name: "Ananya & Rohit", quote: "The film still makes us cry — every moment felt real.", rating: 5 },
  { name: "Meher & Kabir", quote: "Calm, unobtrusive, and completely in control of the day.", rating: 5 },
  { name: "Studio Aara", quote: "Delivered a full campaign shoot ahead of schedule.", rating: 5 },
];

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="Google Reviews" />
          {/* Wire to Google Places API / embedded widget for live review data */}
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {clientReviews.map((r) => (
              <div key={r.name} className="border border-ink/10 p-6">
                <p className="text-gold">{"★".repeat(r.rating)}</p>
                <p className="mt-3 text-sm text-ink/80">&ldquo;{r.quote}&rdquo;</p>
                <p className="mt-4 text-xs uppercase tracking-[0.12em] text-ink/50">{r.name}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-beige/40 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Video" title="Video Testimonials" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-video bg-ink/10" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
