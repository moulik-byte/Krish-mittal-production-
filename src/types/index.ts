export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface VideoAsset {
  id: string;
  src: string;
  poster: string;
  title: string;
  category: string;
  location?: string;
  durationSeconds?: number;
  captionsSrc?: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  image: MediaAsset;
  title?: string;
  location?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  source: "google" | "client" | "video";
  rating?: number;
  videoSrc?: string;
  role?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: MediaAsset;
  bio?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  eventDate?: string;
  serviceInterest: string;
  message: string;
}
