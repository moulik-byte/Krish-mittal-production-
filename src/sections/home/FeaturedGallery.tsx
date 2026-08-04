import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getRecentImages } from "@/lib/gallery";
import { localMedia } from "@/lib/local-media";

const placeholders = [
  { id: "1", label: "Wedding", span: "row-span-2" },
  { id: "2", label: "Pre Wedding", span: "" },
  { id: "3", label: "Mehndi", span: "" },
  { id: "4", label: "Reception", span: "row-span-2" },
  { id: "5", label: "Cocktail", span: "" },
  { id: "6", label: "Haldi", span: "" },
];

export async function FeaturedGallery() {
  const cloudinaryImages = await getRecentImages(6);
  // Before any real Cloudinary uploads exist, show the bundled local sample photos instead of
  // an empty gallery — same idea as the per-category fallback on /portfolio/[category].
  const localFallback = Object.values(localMedia)
    .filter((v): v is NonNullable<typeof v> => Boolean(v))
    .flat()
    .slice(0, 6);
  const images = cloudinaryImages.length > 0 ? cloudinaryImages : localFallback;

  return (
    <section className="bg-beige/40 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Featured Gallery" title="Recent Work" tagline="Moments worth keeping forever" />

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.length > 0
            ? images.map((img, i) => (
                <div
                  key={img.id}
                  className={`group relative overflow-hidden bg-ink/10 ${
                    i % 5 === 0 ? "row-span-2" : ""
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))
            : placeholders.map((item) => (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden bg-ink/10 ${item.span}`}
                >
                  <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-ink/40 transition-transform duration-500 group-hover:scale-105">
                    {item.label}
                  </div>
                </div>
              ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/portfolio" variant="secondary">
            View Full Portfolio
          </Button>
        </div>
      </Container>
    </section>
  );
}
