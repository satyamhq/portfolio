import { buildTwitterImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Satyam Kumar retro portfolio social card";
export const size = ogSize;
export const contentType = ogContentType;

export default function TwitterImage() {
  return buildTwitterImage({
    eyebrow: "Building Hackerzone",
    title: "Satyam Kumar",
    subtitle: "AI, Technology & Communities",
    accent: "secondary",
  });
}
