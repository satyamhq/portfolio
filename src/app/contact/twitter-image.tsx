import { buildTwitterImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Contact Satyam Kumar";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return buildTwitterImage({
    eyebrow: "Contact",
    title: "Satyam Kumar",
    subtitle: "satyam31sk@gmail.com | LinkedIn",
    accent: "primary",
  });
}
