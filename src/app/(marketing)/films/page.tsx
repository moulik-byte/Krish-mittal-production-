import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";
import { filmCategories } from "@/lib/site-config";
import { getCategoryVideos } from "@/lib/gallery";

// Revalidate periodically so videos uploaded via /admin show up without a redeploy.
export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Films",
  description:
    "Wedding films, commercial films, highlight reels, and Instagram reels by Krish Mittal.",
  path: "/films",
});

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default async function FilmsPage() {
  const categoryVideos = await Promise.all(
    filmCategories.map(async (cat) => ({ cat, videos: await getCategoryVideos(cat.slug) }))
  );

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Films" title="Cinematic Wedding & Brand Films" tagline="Where memories move" />

        {categoryVideos.map(({ cat, videos }) => (
          <div key={cat.slug} className="mt-16 first:mt-12">
            <h3 className="font-display text-xl">{cat.label}</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {videos.length > 0
                ? videos.map((video) => (
                    <div key={video.id} className="group relative aspect-video overflow-hidden bg-ink">
                      <video
                        className="h-full w-full object-cover"
                        controls
                        preload="none"
                        poster={video.poster}
                      >
                        <source src={video.src} type="video/mp4" />
                        {video.captionsSrc && (
                          <track kind="captions" src={video.captionsSrc} srcLang="en" label="English" default />
                        )}
                      </video>
                      {(video.durationSeconds || video.location) && (
                        <div className="pointer-events-none absolute bottom-3 left-3 text-xs uppercase tracking-[0.1em] text-paper/70">
                          {video.durationSeconds ? formatDuration(video.durationSeconds) : ""}
                          {video.durationSeconds && video.location ? " · " : ""}
                          {video.location ?? ""}
                        </div>
                      )}
                    </div>
                  ))
                : Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="group relative aspect-video overflow-hidden bg-ink">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 text-paper transition-transform group-hover:scale-105">
                          ▶
                        </span>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
