"use client";

import { useState } from "react";
import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui/Container";
import { computeSingleFaceDescriptor } from "@/lib/face-client";
import type { FaceSearchResult } from "@/types/face";

type Status = "idle" | "loading-models" | "detecting" | "searching" | "done" | "no-face" | "error";

export default function FindMePage() {
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<FaceSearchResult[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  async function onFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setResults([]);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus("loading-models");

    try {
      setStatus("detecting");
      const descriptor = await computeSingleFaceDescriptor(file);

      if (!descriptor) {
        setStatus("no-face");
        return;
      }

      setStatus("searching");
      const res = await fetch("/api/face-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descriptor }),
      });
      const data = await res.json();
      setResults(data.results ?? []);
      setStatus("done");
    } catch {
      setStatus("error");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Find My Photos"
          title="See Yourself in the Gallery"
          tagline="Every face, its own story"
        />

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink/70">
          Upload a clear, front-facing photo of yourself and we&apos;ll search every photo Krish
          has uploaded for ones you appear in.
        </p>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-ink/50">
          Your photo is analyzed entirely in your own browser — it is never uploaded or stored
          anywhere. Only a mathematical description of your face (not the photo itself) is sent
          to our server to find matches.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <label className="inline-flex cursor-pointer items-center justify-center border border-ink bg-ink px-8 py-3 text-xs uppercase tracking-[0.08em] text-paper transition-colors hover:bg-transparent hover:text-ink">
            {status === "idle" ? "Upload a Selfie" : "Try a Different Photo"}
            <input type="file" accept="image/*" className="hidden" onChange={onFileSelected} />
          </label>

          {previewUrl && (
            <div className="relative h-16 w-16 overflow-hidden rounded-full border border-ink/15">
              {/* eslint-disable-next-line @next/next/no-img-element -- local object URL, not a next/image-eligible remote source */}
              <img src={previewUrl} alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        <div className="mt-6 min-h-[1.5rem] text-sm">
          {status === "loading-models" && <p className="text-ink/60">Loading face detection…</p>}
          {status === "detecting" && <p className="text-ink/60">Looking for a face in your photo…</p>}
          {status === "searching" && <p className="text-ink/60">Searching the gallery…</p>}
          {status === "no-face" && (
            <p className="text-red-700">
              We couldn&apos;t find a clear face in that photo — try a front-facing, well-lit shot.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-700">Something went wrong. Please try again.</p>
          )}
          {status === "done" && results.length === 0 && (
            <p className="text-ink/60">
              No matches found yet — Krish may not have uploaded photos of you yet, or try a
              clearer photo.
            </p>
          )}
          {status === "done" && results.length > 0 && (
            <p className="text-gold">
              Found {results.length} photo{results.length === 1 ? "" : "s"}
            </p>
          )}
        </div>

        {results.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {results.map((r) => (
              <div key={r.photoId} className="relative aspect-square overflow-hidden bg-ink/10">
                <Image
                  src={r.photoUrl}
                  alt="Matched photo"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
