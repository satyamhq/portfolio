import { buildTwitterImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "About Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildTwitterImage({
    eyebrow: "About",
    title: "Satyam Kumar",
    subtitle: "Hackerzone | Rise | Certifications",
    accent: "accent",
  });
}
