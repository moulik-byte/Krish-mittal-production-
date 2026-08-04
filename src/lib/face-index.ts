import { getCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";
import type { FaceIndexEntry } from "@/types/face";

const INDEX_PUBLIC_ID = "face-index/index";

/**
 * The whole face index lives in one JSON file on Cloudinary (resource_type: raw), not a
 * database — this project has no database. That keeps search fast (one fetch, not one per
 * photo) at the cost of a small race risk if two admin uploads finish at the exact same
 * instant (last write wins). Fine for a single-admin dashboard; would need a real datastore
 * if this ever grows into a multi-admin or high-volume tool.
 */
export async function getFaceIndex(): Promise<FaceIndexEntry[]> {
  if (!isCloudinaryConfigured()) return [];

  const cloudinary = getCloudinary()!;
  const url = cloudinary.url(INDEX_PUBLIC_ID, {
    resource_type: "raw",
    secure: true,
  });

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const data = (await res.json()) as FaceIndexEntry[];
    return Array.isArray(data) ? data : [];
  } catch {
    // No index uploaded yet, or transient network issue — treat as empty rather than erroring.
    return [];
  }
}

export async function saveFaceIndex(entries: FaceIndexEntry[]): Promise<void> {
  const cloudinary = getCloudinary();
  if (!cloudinary) throw new Error("Cloudinary isn't configured");

  const json = JSON.stringify(entries);
  const dataUri = `data:application/json;base64,${Buffer.from(json).toString("base64")}`;

  await cloudinary.uploader.upload(dataUri, {
    resource_type: "raw",
    public_id: INDEX_PUBLIC_ID,
    overwrite: true,
    invalidate: true,
  });
}

/** Adds or replaces one photo's entry (by photoId) and persists the updated index. */
export async function upsertFaceIndexEntry(entry: FaceIndexEntry): Promise<void> {
  const current = await getFaceIndex();
  const next = current.filter((e) => e.photoId !== entry.photoId);
  next.push(entry);
  await saveFaceIndex(next);
}

/** Removes a photo's entry (used when a photo is deleted via /admin) and persists the index. */
export async function removeFaceIndexEntry(photoId: string): Promise<void> {
  const current = await getFaceIndex();
  const next = current.filter((e) => e.photoId !== photoId);
  if (next.length !== current.length) {
    await saveFaceIndex(next);
  }
}

/** Euclidean distance between two equal-length descriptor vectors. */
export function descriptorDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}
