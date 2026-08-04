import { NextResponse } from "next/server";
import { getFaceIndex, descriptorDistance } from "@/lib/face-index";
import type { FaceSearchResult } from "@/types/face";

const DESCRIPTOR_LENGTH = 128;
// face-api.js convention: distances below ~0.6 are considered the same person for its
// pretrained recognition model. Kept slightly tighter here to favor precision over recall —
// a guest missing a photo is a smaller problem than a guest seeing a stranger's photos.
const MATCH_THRESHOLD = 0.55;
const MAX_RESULTS = 60;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const descriptor = body?.descriptor;

  if (
    !Array.isArray(descriptor) ||
    descriptor.length !== DESCRIPTOR_LENGTH ||
    !descriptor.every((n) => typeof n === "number")
  ) {
    return NextResponse.json({ error: "descriptor must be an array of 128 numbers" }, { status: 400 });
  }

  const index = await getFaceIndex();
  const results: FaceSearchResult[] = [];

  for (const entry of index) {
    let best = Infinity;
    for (const faceDescriptor of entry.descriptors) {
      const d = descriptorDistance(descriptor, faceDescriptor);
      if (d < best) best = d;
    }
    if (best < MATCH_THRESHOLD) {
      results.push({
        photoId: entry.photoId,
        photoUrl: entry.photoUrl,
        category: entry.category,
        distance: best,
      });
    }
  }

  results.sort((a, b) => a.distance - b.distance);

  return NextResponse.json({ results: results.slice(0, MAX_RESULTS) });
}
