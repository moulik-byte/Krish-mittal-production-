import { NextResponse } from "next/server";
import { getCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";

export async function POST(request: Request) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json({ error: "Cloudinary isn't configured yet." }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  const publicId = body?.publicId;
  const resourceType = body?.resourceType === "video" ? "video" : "image";

  const validPrefix =
    typeof publicId === "string" && (publicId.startsWith("photos/") || publicId.startsWith("videos/"));

  if (!validPrefix) {
    return NextResponse.json({ error: "Invalid publicId" }, { status: 400 });
  }

  const cloudinary = getCloudinary()!;
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });

  return NextResponse.json({ ok: true });
}
