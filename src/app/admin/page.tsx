"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  portfolioCategories,
  filmCategories,
  type PortfolioCategorySlug,
  type FilmCategorySlug,
} from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { computeAllFaceDescriptors } from "@/lib/face-client";

type MediaType = "photo" | "video";

interface ImageItem {
  id: string;
  src: string;
  alt: string;
}

interface VideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  durationSeconds?: number;
}

const MAX_PHOTO_BYTES = 15 * 1024 * 1024; // 15MB
const MAX_VIDEO_BYTES = 300 * 1024 * 1024; // 300MB — Cloudinary's own plan limits may be lower

interface SignatureResponse {
  signature: string;
  timestamp: number;
  apiKey: string;
  cloudName: string;
  folder: string;
}

export default function AdminDashboardPage() {
  const [mediaType, setMediaType] = useState<MediaType>("photo");
  const [photoCategory, setPhotoCategory] = useState<PortfolioCategorySlug>(
    portfolioCategories[0].slug
  );
  const [filmCategory, setFilmCategory] = useState<FilmCategorySlug>(filmCategories[0].slug);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const category = mediaType === "photo" ? photoCategory : filmCategory;

  async function loadMedia() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/media?type=${mediaType}&category=${category}`);
      const data = await res.json();
      if (mediaType === "photo") setImages(data.items ?? []);
      else setVideos(data.items ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedia();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mediaType, category]);

  async function uploadOne(
    file: File,
    folder: string
  ): Promise<{ ok: true; publicId: string; url: string } | { ok: false; reason?: string }> {
    const sigRes = await fetch("/api/admin/upload-signature", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder }),
    });
    const sig: SignatureResponse | { error: string } = await sigRes.json();

    if (!sigRes.ok || !("signature" in sig)) {
      return { ok: false, reason: "error" in sig ? sig.error : "Could not get an upload signature" };
    }

    // Uploads go straight from the browser to Cloudinary — our server only ever sees a
    // signature, never the file bytes, so there's no server payload-size limit to hit.
    const cloudinaryForm = new FormData();
    cloudinaryForm.append("file", file);
    cloudinaryForm.append("api_key", sig.apiKey);
    cloudinaryForm.append("timestamp", String(sig.timestamp));
    cloudinaryForm.append("signature", sig.signature);
    cloudinaryForm.append("folder", sig.folder);

    const resourceType = mediaType === "photo" ? "image" : "video";
    const uploadRes = await fetch(
      `https://api.cloudinary.com/v1_1/${sig.cloudName}/${resourceType}/upload`,
      { method: "POST", body: cloudinaryForm }
    );

    if (!uploadRes.ok) {
      return { ok: false, reason: "Cloudinary rejected the upload" };
    }
    const uploadData = await uploadRes.json();
    return { ok: true, publicId: uploadData.public_id, url: uploadData.secure_url };
  }

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setMessage(null);

    const maxBytes = mediaType === "photo" ? MAX_PHOTO_BYTES : MAX_VIDEO_BYTES;
    const expectedPrefix = mediaType === "photo" ? "image/" : "video/";
    const folder = `${mediaType === "photo" ? "photos" : "videos"}/${category}`;

    let succeeded = 0;
    let failed = 0;
    let facesIndexed = 0;

    for (const file of Array.from(files)) {
      if (!file.type.startsWith(expectedPrefix)) {
        failed += 1;
        continue;
      }
      if (file.size > maxBytes) {
        failed += 1;
        continue;
      }
      const result = await uploadOne(file, folder);
      if (!result.ok) {
        failed += 1;
        continue;
      }
      succeeded += 1;

      if (mediaType === "photo") {
        setMessage(`Uploaded ${succeeded} — scanning for faces…`);
        try {
          const descriptors = await computeAllFaceDescriptors(result.url);
          await fetch("/api/admin/face-index", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              photoId: result.publicId,
              photoUrl: result.url,
              category,
              descriptors,
            }),
          });
          if (descriptors.length > 0) facesIndexed += 1;
        } catch {
          // Face indexing is a best-effort enhancement — an upload should still count as a
          // success even if face detection fails for this file (e.g. a corrupt image).
        }
      }
    }

    setMessage(
      `Uploaded ${succeeded} ${mediaType}${succeeded === 1 ? "" : "s"}` +
        (failed ? ` — ${failed} failed` : "") +
        (mediaType === "photo" && succeeded > 0 ? ` — faces found in ${facesIndexed}` : "")
    );
    setUploading(false);
    e.target.value = "";
    await loadMedia();
  }

  async function onDeleteImage(id: string) {
    if (!confirm("Remove this photo?")) return;
    const res = await fetch("/api/admin/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId: id, resourceType: "image" }),
    });
    if (res.ok) {
      setImages((prev) => prev.filter((img) => img.id !== id));
      fetch("/api/admin/face-index", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId: id }),
      }).catch(() => {
        // Best-effort cleanup — a stale face-index entry pointing at a deleted photo will
        // simply stop matching anything useful next time it's fetched, not break search.
      });
    }
  }

  async function onDeleteVideo(id: string) {
    if (!confirm("Remove this video?")) return;
    const res = await fetch("/api/admin/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId: id, resourceType: "video" }),
    });
    if (res.ok) setVideos((prev) => prev.filter((v) => v.id !== id));
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl">Media Manager</h1>
          <Button variant="ghost" onClick={onLogout}>
            Log Out
          </Button>
        </div>

        <div className="mt-8 inline-flex border border-ink/15">
          {(["photo", "video"] as MediaType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMediaType(t)}
              className={`px-6 py-2 text-xs uppercase tracking-[0.1em] transition-colors ${
                mediaType === t ? "bg-ink text-paper" : "text-ink/70 hover:text-gold"
              }`}
            >
              {t === "photo" ? "Photos" : "Films"}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-end gap-6">
          <label className="grid gap-2 text-sm">
            <span className="text-xs uppercase tracking-[0.1em] text-ink/60">Category</span>
            {mediaType === "photo" ? (
              <select
                className="field"
                value={photoCategory}
                onChange={(e) => setPhotoCategory(e.target.value as PortfolioCategorySlug)}
              >
                {portfolioCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
            ) : (
              <select
                className="field"
                value={filmCategory}
                onChange={(e) => setFilmCategory(e.target.value as FilmCategorySlug)}
              >
                {filmCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
            )}
          </label>

          <label className="inline-flex cursor-pointer items-center justify-center border border-ink bg-ink px-6 py-3 text-xs uppercase tracking-[0.08em] text-paper transition-colors hover:bg-transparent hover:text-ink">
            {uploading ? "Uploading…" : `Upload ${mediaType === "photo" ? "Photos" : "Films"}`}
            <input
              type="file"
              accept={mediaType === "photo" ? "image/*" : "video/*"}
              multiple
              className="hidden"
              onChange={onUpload}
              disabled={uploading}
            />
          </label>
        </div>

        <p className="mt-3 text-xs text-ink/50">
          {mediaType === "photo"
            ? "Up to 15MB per photo."
            : "Up to 300MB per video (your Cloudinary plan's own limits may be lower)."}
        </p>

        {message && <p className="mt-4 text-sm text-gold">{message}</p>}

        {mediaType === "photo" ? (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {loading && <p className="text-sm text-ink/60">Loading…</p>}
            {!loading && images.length === 0 && (
              <p className="text-sm text-ink/60">No photos in this category yet.</p>
            )}
            {images.map((img) => (
              <div key={img.id} className="group relative aspect-square overflow-hidden bg-ink/10">
                <Image src={img.src} alt={img.alt} fill sizes="25vw" className="object-cover" />
                <button
                  type="button"
                  onClick={() => onDeleteImage(img.id)}
                  className="absolute right-2 top-2 hidden rounded-full bg-ink/80 px-3 py-1 text-xs text-paper group-hover:block"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {loading && <p className="text-sm text-ink/60">Loading…</p>}
            {!loading && videos.length === 0 && (
              <p className="text-sm text-ink/60">No videos in this category yet.</p>
            )}
            {videos.map((video) => (
              <div key={video.id} className="group relative aspect-video overflow-hidden bg-ink">
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  preload="none"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onDeleteVideo(video.id)}
                  className="absolute right-2 top-2 hidden rounded-full bg-ink/80 px-3 py-1 text-xs text-paper group-hover:block"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
