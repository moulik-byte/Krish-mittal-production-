import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";
import { portfolioCategories } from "@/lib/site-config";
import { siteConfig } from "@/lib/site-config";
import { getCategoryImages } from "@/lib/gallery";
import { getLocalMedia } from "@/lib/local-media";

// Revalidate periodically so photos uploaded via /admin show up without a redeploy.
export const revalidate = 300;

export function generateStaticParams() {
  return portfolioCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const match = portfolioCategories.find((c) => c.slug === category);
  const label = match?.label ?? category;

  return buildMetadata({
    title: `${label} Photography`,
    description: `${label} photography and highlights from Krish Mittal's portfolio.`,
    path: `/portfolio/${category}`,
  });
}

export default async function PortfolioCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const match = portfolioCategories.find((c) => c.slug === category);

  if (!match) notFound();

  const cloudinaryImages = await getCategoryImages(category);
  const images = cloudinaryImages.length > 0 ? cloudinaryImages : getLocalMedia(category);

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Portfolio" title={match.label} />

        {/* Grid feeds a lightbox component (Phase 2) — each cell opens the full-res image/gallery */}
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {images.length > 0
            ? images.map((img, i) => (
                <div key={img.id} className="group relative overflow-hidden bg-ink/10">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    priority={i < 3}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ))
            : Array.from({ length: 9 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Open ${match.label} photo ${i + 1}`}
                  className="bg-ink/10 transition-transform duration-300 hover:scale-[1.02]"
                />
              ))}
        </div>

        <div className="mt-14 border-t border-gold-soft pt-8 text-center">
          <p className="mb-4 text-sm text-ink/70">
            Want to see more? Follow Krish Mittal on Instagram.
          </p>
          <Button href={siteConfig.contact.instagram} variant="secondary">
            Follow on Instagram
          </Button>
        </div>
      </Container>
    </section>
  );
}
