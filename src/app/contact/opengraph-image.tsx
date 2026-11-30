import { buildOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Contact Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildOgImage({
    eyebrow: "Contact",
    title: "Connect with Satyam",
    subtitle: "Email | LinkedIn | GitHub",
    accent: "primary",
  });
}
