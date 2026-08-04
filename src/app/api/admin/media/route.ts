import { NextResponse } from "next/server";
import { getCategoryImages, getCategoryVideos } from "@/lib/gallery";
import { portfolioCategories, filmCategories } from "@/lib/site-config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const category = searchParams.get("category") ?? "";

  if (type === "photo") {
    if (!portfolioCategories.some((c) => c.slug === category)) {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }
    const items = await getCategoryImages(category);
    return NextResponse.json({ items });
  }

  if (type === "video") {
    if (!filmCategories.some((c) => c.slug === category)) {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 });
    }
    const items = await getCategoryVideos(category);
    return NextResponse.json({ items });
  }

  return NextResponse.json({ error: "type must be 'photo' or 'video'" }, { status: 400 });
}
