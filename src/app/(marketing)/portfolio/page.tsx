import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";
import { portfolioCategories } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Browse Krish Mittal's wedding, pre-wedding, product, fashion, and content creation portfolio by category.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Portfolio" title="Every Category, One Story" tagline="A thousand stories, beautifully told" />

        {/* Category filter — client-side filtering/search to be wired up with real gallery data */}
        <div className="mt-10 flex flex-wrap gap-3">
          {portfolioCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/portfolio/${cat.slug}`}
              className="border border-ink/15 px-5 py-2 text-xs uppercase tracking-[0.12em] text-ink/70 transition-colors hover:border-gold hover:text-gold"
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-ink/10" />
          ))}
        </div>
      </Container>
    </section>
  );
}
