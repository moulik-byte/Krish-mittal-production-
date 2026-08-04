import { Container, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getRecentVideos } from "@/lib/gallery";

export async function FeaturedFilm() {
  const [video] = await getRecentVideos(1);

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Featured Film" title="This Season's Story" tagline="Every frame, a heartbeat" />

        <div className="relative mt-12 aspect-video w-full overflow-hidden bg-ink">
          {video ? (
            <video className="h-full w-full object-cover" controls preload="none" poster={video.poster}>
              <source src={video.src} type="video/mp4" />
              {video.captionsSrc && (
                <track kind="captions" src={video.captionsSrc} srcLang="en" label="English" default />
              )}
            </video>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                aria-label="Play featured film"
                className="flex h-20 w-20 items-center justify-center rounded-full border border-paper/40 text-paper transition-transform duration-300 hover:scale-105 hover:border-gold hover:text-gold"
              >
                ▶
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="max-w-md text-sm text-ink/70">
            A five-minute cut from a wedding shot across three days — full film available on request.
          </p>
          <Button href="/films" variant="ghost">
            Watch More Films →
          </Button>
        </div>
      </Container>
    </section>
  );
}
