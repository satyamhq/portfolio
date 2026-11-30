import { buildOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Projects by Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildOgImage({
    eyebrow: "Projects",
    title: "31 Repositories",
    subtitle: "Products | AI Builds | Learning",
    accent: "primary",
  });
}
