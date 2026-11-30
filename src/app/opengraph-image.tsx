import { buildOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Satyam Kumar Portfolio preview";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return buildOgImage({
    eyebrow: "Satyam Kumar",
    title: "Satyam Kumar",
    subtitle: "Building Hackerzone | Where AI builders ship.",
    accent: "primary",
  });
}
