import { NextResponse } from "next/server";
import { getCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";

// Only these folder prefixes may be signed — keeps the signature endpoint from being used
// to write anywhere in the Cloudinary account.
const FOLDER_PATTERN = /^(photos|videos)\/[a-z0-9-]+$/;

export async function POST(request: Request) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Cloudinary isn't configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
      },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => null);
  const folder = body?.folder;

  if (typeof folder !== "string" || !FOLDER_PATTERN.test(folder)) {
    return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
  }

  const cloudinary = getCloudinary()!;
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { timestamp, folder };
  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!
  );

  return NextResponse.json({
    signature,
    timestamp,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    folder,
  });
}
