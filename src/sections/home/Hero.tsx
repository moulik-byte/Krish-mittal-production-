import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="curtain relative flex h-[92vh] min-h-[560px] w-full items-end overflow-hidden bg-ink">
      {/* Replace with public/videos/hero/hero-reel.mp4 — 20–30s muted autoplay loop */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/branding/hero-poster.jpg"
      >
        <source src="/videos/hero/hero-reel.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-16 md:px-10 md:pb-24">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">
          Wedding Photography &amp; Cinematography
        </p>
        <p className="font-script mb-2 text-2xl text-gold md:text-3xl">
          For love, beautifully framed
        </p>
        <h1 className="font-display max-w-3xl text-5xl leading-[1.05] text-paper md:text-8xl">
          Stories told the way they were felt.
        </h1>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/portfolio" variant="primary" className="bg-paper text-ink border-paper hover:bg-transparent hover:text-paper">
            View Portfolio
          </Button>
          <Button href="/contact" variant="secondary" className="border-paper/60 text-paper hover:border-gold hover:text-gold">
            Enquire About Your Date
          </Button>
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-paper/60">
          Available across India &amp; for destination weddings worldwide
        </p>
      </div>
    </section>
  );
}
