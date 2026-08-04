import { Hero } from "@/sections/home/Hero";
import { FeaturedFilm } from "@/sections/home/FeaturedFilm";
import { FeaturedGallery } from "@/sections/home/FeaturedGallery";
import { Services } from "@/sections/home/Services";
import { WhyChooseUs } from "@/sections/home/WhyChooseUs";
import { InstagramFeed } from "@/sections/home/InstagramFeed";
import { TestimonialsPreview } from "@/sections/home/TestimonialsPreview";
import { ContactCTA } from "@/sections/home/ContactCTA";
import { localBusinessSchema } from "@/lib/seo";

// Revalidate periodically so photos uploaded via /admin show up without a redeploy.
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <Hero />
      <FeaturedFilm />
      <FeaturedGallery />
      <Services />
      <WhyChooseUs />
      <InstagramFeed />
      <TestimonialsPreview />
      <ContactCTA />
    </>
  );
}
