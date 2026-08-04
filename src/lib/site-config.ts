export const siteConfig = {
  name: "Krish Mittal Production",
  tagline: "Wedding Photography & Cinematography",
  description:
    "Krish Mittal is a luxury wedding photographer and cinematographer creating cinematic films and portraits for weddings, brands, and fashion — available across India and for destination weddings worldwide.",
  url: "https://www.krishmittal.com",
  ogImage: "/images/branding/og-image.jpg",
  keywords: [
    "Wedding Photographer",
    "Wedding Cinematographer",
    "Pre Wedding Shoot",
    "Luxury Wedding Photography",
    "Product Photography",
    "Content Creator",
  ],
  contact: {
    whatsapp: "https://wa.me/918851825040",
    phone: "+91 88518 25040",
    email: "hello@krishmittal.com",
    instagram: "https://www.instagram.com/krishmittalproduction",
    mapsUrl: "https://maps.google.com/?q=Krish+Mittal+Photography",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Films", href: "/films" },
  { label: "Find My Photos", href: "/find-me" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const portfolioCategories = [
  { slug: "wedding", label: "Wedding" },
  { slug: "haldi", label: "Haldi" },
  { slug: "mehndi", label: "Mehndi" },
  { slug: "cocktail", label: "Cocktail" },
  { slug: "reception", label: "Reception" },
  { slug: "pre-wedding", label: "Pre Wedding" },
  { slug: "product", label: "Product Shoot" },
  { slug: "content-creation", label: "Content Creation" },
  { slug: "fashion", label: "Fashion" },
  { slug: "portrait", label: "Portrait" },
] as const;

export const filmCategories = [
  { slug: "wedding-films", label: "Wedding Films" },
  { slug: "commercial-films", label: "Commercial Films" },
  { slug: "highlight-films", label: "Highlight Films" },
  { slug: "instagram-reels", label: "Instagram Reels" },
] as const;

export const services = [
  {
    slug: "wedding-photography",
    label: "Wedding Photography",
    description:
      "Full wedding coverage across every ceremony, shot to feel timeless rather than staged.",
  },
  {
    slug: "wedding-films",
    label: "Wedding Films",
    description:
      "Cinematic wedding films — highlight reels and feature-length cuts with sound design.",
  },
  {
    slug: "pre-wedding",
    label: "Pre Wedding",
    description: "Location-led pre-wedding shoots built around a story, not a checklist of poses.",
  },
  {
    slug: "commercial-shoot",
    label: "Commercial Shoot",
    description: "Brand and product films for teams who need work that looks premium on-screen.",
  },
  {
    slug: "fashion-shoot",
    label: "Fashion Shoot",
    description: "Editorial fashion photography for labels and creators.",
  },
  {
    slug: "product-shoot",
    label: "Product Shoot",
    description: "Studio and lifestyle product photography for e-commerce and campaigns.",
  },
  {
    slug: "content-creation",
    label: "Content Creation",
    description: "Ongoing photo and reel content for brands and restaurants.",
  },
] as const;

export type PortfolioCategorySlug = (typeof portfolioCategories)[number]["slug"];
export type FilmCategorySlug = (typeof filmCategories)[number]["slug"];
