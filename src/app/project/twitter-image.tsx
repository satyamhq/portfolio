import { buildTwitterImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Projects by Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildTwitterImage({
    eyebrow: "Projects",
    title: "Satyam Kumar",
    subtitle: "Superrank | Hackerzone | Rise | Curely",
    accent: "primary",
  });
}
