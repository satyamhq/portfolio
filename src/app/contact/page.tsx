import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/contact-page-client";
import { siteUrl } from "@/lib/site-config";

const contactOgImageUrl = `${siteUrl}/contact/opengraph-image`;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Satyam Kumar via satyam31sk@gmail.com, LinkedIn, or GitHub.",
  alternates: {
    canonical: "/contact",
  },
  keywords: [
    "contact satyam kumar",
    "satyam31sk@gmail.com",
    "satyamhq",
    "Hackerzone",
  ],
  openGraph: {
    title: "Contact Satyam Kumar",
    description:
      "Reach out via email (satyam31sk@gmail.com), LinkedIn, or GitHub.",
    url: `${siteUrl}/contact`,
    type: "website",
    images: [
      {
        url: contactOgImageUrl,
        width: 1200,
        height: 630,
        alt: "Contact Satyam Kumar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Satyam Kumar",
    description:
      "Reach out via email (satyam31sk@gmail.com), LinkedIn, or GitHub.",
    images: [contactOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Satyam Kumar",
    url: `${siteUrl}/contact`,
    description: "Contact Satyam Kumar via email, LinkedIn, or GitHub.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactJsonLd) }}
      />
      <ContactPageClient />
    </>
  );
}
