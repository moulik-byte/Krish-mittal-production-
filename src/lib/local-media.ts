import type { MediaAsset } from "@/types";

/**
 * Real sample photos bundled with the project as static files under public/images/<category>/.
 * These are shown only as a fallback when Cloudinary has no uploads yet for that category —
 * once real photos are uploaded via /admin, Cloudinary takes over automatically (see
 * src/lib/gallery.ts). Keeps the site from showing empty placeholder blocks before Cloudinary
 * is configured.
 */
export const localMedia: Partial<Record<string, MediaAsset[]>> = {
  wedding: [
    { id: "local-wedding-001", src: "/images/wedding/wedding-001.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-002", src: "/images/wedding/wedding-002.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-003", src: "/images/wedding/wedding-003.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-004", src: "/images/wedding/wedding-004.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-005", src: "/images/wedding/wedding-005.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-006", src: "/images/wedding/wedding-006.jpg", alt: "Wedding photo", width: 2400, height: 1601 },
    { id: "local-wedding-007", src: "/images/wedding/wedding-007.jpg", alt: "Wedding photo", width: 2400, height: 1600 },
    { id: "local-wedding-008", src: "/images/wedding/wedding-008.jpg", alt: "Wedding photo", width: 2400, height: 1600 },
  ],
  haldi: [
    { id: "local-haldi-001", src: "/images/haldi/haldi-001.jpg", alt: "Haldi photo", width: 1440, height: 2160 },
  ],
};

export function getLocalMedia(category: string): MediaAsset[] {
  return localMedia[category] ?? [];
}
