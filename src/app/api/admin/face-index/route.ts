import { NextResponse } from "next/server";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { upsertFaceIndexEntry, removeFaceIndexEntry } from "@/lib/face-index";
import { portfolioCategories } from "@/lib/site-config";

const DESCRIPTOR_LENGTH = 128;

function isValidDescriptor(d: unknown): d is number[] {
  return Array.isArray(d) && d.length === DESCRIPTOR_LENGTH && d.every((n) => typeof n === "number");
}

export async function POST(request: Request) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json({ error: "Cloudinary isn't configured yet." }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  const { photoId, photoUrl, category, descriptors } = body ?? {};

  if (typeof photoId !== "string" || !photoId.startsWith("photos/")) {
    return NextResponse.json({ error: "Invalid photoId" }, { status: 400 });
  }
  if (typeof photoUrl !== "string" || !photoUrl.startsWith("https://")) {
    return NextResponse.json({ error: "Invalid photoUrl" }, { status: 400 });
  }
  if (!portfolioCategories.some((c) => c.slug === category)) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }
  if (!Array.isArray(descriptors) || !descriptors.every(isValidDescriptor)) {
    return NextResponse.json({ error: "descriptors must be an array of 128-number arrays" }, { status: 400 });
  }

  // No faces found in this photo (a venue shot, detail shot, etc.) — nothing to index, and
  // explicitly remove any stale entry in case this photoId was re-uploaded.
  if (descriptors.length === 0) {
    await removeFaceIndexEntry(photoId);
    return NextResponse.json({ ok: true, indexed: false });
  }

  await upsertFaceIndexEntry({ photoId, photoUrl, category, descriptors });
  return NextResponse.json({ ok: true, indexed: true, faceCount: descriptors.length });
}

export async function DELETE(request: Request) {
  const body = await request.json().catch(() => null);
  const photoId = body?.photoId;

  if (typeof photoId !== "string" || !photoId.startsWith("photos/")) {
    return NextResponse.json({ error: "Invalid photoId" }, { status: 400 });
  }

  await removeFaceIndexEntry(photoId);
  return NextResponse.json({ ok: true });
}
