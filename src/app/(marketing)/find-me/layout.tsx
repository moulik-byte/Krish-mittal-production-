import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Find My Photos",
  description:
    "Upload a selfie to find every photo you appear in from Krish Mittal Production's galleries.",
  path: "/find-me",
});

export default function FindMeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
