import { getCloudinary } from "@/lib/cloudinary";
import type { MediaAsset, VideoAsset } from "@/types";

interface CloudinaryResource {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  context?: { custom?: { alt?: string } };
}

interface CloudinaryVideoResource {
  public_id: string;
  secure_url: string;
  duration?: number;
  context?: { custom?: { title?: string; location?: string; captions?: string } };
}

/** Images uploaded under photos/<category>/ in Cloudinary. Empty array if not configured or on error. */
export async function getCategoryImages(category: string, max = 24): Promise<MediaAsset[]> {
  const cloudinary = getCloudinary();
  if (!cloudinary) return [];

  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: `photos/${category}/`,
      max_results: max,
      context: true,
    });

    const resources = result.resources as CloudinaryResource[];
    return resources.map((r) => ({
      id: r.public_id,
      src: r.secure_url,
      alt: r.context?.custom?.alt ?? `${category} photo`,
      width: r.width,
      height: r.height,
    }));
  } catch (err) {
    console.error(`Failed to load Cloudinary images for "${category}":`, err);
    return [];
  }
}

/** Most recent images across every category, for the homepage featured gallery. */
export async function getRecentImages(max = 8): Promise<MediaAsset[]> {
  const cloudinary = getCloudinary();
  if (!cloudinary) return [];

  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "photos/",
      max_results: max,
      direction: "desc",
      context: true,
    });

    const resources = result.resources as CloudinaryResource[];
    return resources.map((r) => ({
      id: r.public_id,
      src: r.secure_url,
      alt: r.context?.custom?.alt ?? "Recent work",
      width: r.width,
      height: r.height,
    }));
  } catch (err) {
    console.error("Failed to load recent Cloudinary images:", err);
    return [];
  }
}

/** Videos uploaded under videos/<filmCategory>/ in Cloudinary. Empty array if not configured or on error. */
export async function getCategoryVideos(category: string, max = 24): Promise<VideoAsset[]> {
  const cloudinary = getCloudinary();
  if (!cloudinary) return [];

  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "video",
      prefix: `videos/${category}/`,
      max_results: max,
      context: true,
    });

    const resources = result.resources as CloudinaryVideoResource[];
    return resources.map((r) => ({
      id: r.public_id,
      src: r.secure_url,
      poster: cloudinary.url(r.public_id, {
        resource_type: "video",
        format: "jpg",
        transformation: [{ start_offset: "0" }],
      }),
      title: r.context?.custom?.title ?? "Film",
      category,
      location: r.context?.custom?.location,
      durationSeconds: r.duration ? Math.round(r.duration) : undefined,
      captionsSrc: r.context?.custom?.captions,
    }));
  } catch (err) {
    console.error(`Failed to load Cloudinary videos for "${category}":`, err);
    return [];
  }
}

/** Most recent video across every film category, for the homepage featured film. */
export async function getRecentVideos(max = 1): Promise<VideoAsset[]> {
  const cloudinary = getCloudinary();
  if (!cloudinary) return [];

  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "video",
      prefix: "videos/",
      max_results: max,
      direction: "desc",
      context: true,
    });

    const resources = result.resources as CloudinaryVideoResource[];
    return resources.map((r) => ({
      id: r.public_id,
      src: r.secure_url,
      poster: cloudinary.url(r.public_id, {
        resource_type: "video",
        format: "jpg",
        transformation: [{ start_offset: "0" }],
      }),
      title: r.context?.custom?.title ?? "Film",
      category: "featured",
      location: r.context?.custom?.location,
      durationSeconds: r.duration ? Math.round(r.duration) : undefined,
      captionsSrc: r.context?.custom?.captions,
    }));
  } catch (err) {
    console.error("Failed to load recent Cloudinary videos:", err);
    return [];
  }
}
