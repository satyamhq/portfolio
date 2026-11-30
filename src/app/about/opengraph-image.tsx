import { buildOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "About Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildOgImage({
    eyebrow: "About",
    title: "About Satyam Kumar",
    subtitle: "Founder · Hackerzone & Rise",
    accent: "accent",
  });
}
