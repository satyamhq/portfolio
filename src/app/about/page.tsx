import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/about-page-client";
import type { TimelineItem } from "@/components/portfolio/about-timeline";
import { satyamExperience } from "@/lib/satyam-profile";
import { personName, siteUrl } from "@/lib/site-config";

const aboutOgImageUrl = `${siteUrl}/about/opengraph-image`;

export const metadata: Metadata = {
  title: "About",
  description:
    "Experience, education, certifications, skills, and activity of Satyam Kumar.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "about satyam kumar",
    "satyamhq",
    "Hackerzone",
    "Rise",
    "Lovely Professional University",
  ],
  openGraph: {
    title: "About Satyam Kumar",
    description:
      "Building Hackerzone | Where AI builders ship. Experience, education, certifications, and skills.",
    url: `${siteUrl}/about`,
    type: "profile",
    images: [
      {
        url: aboutOgImageUrl,
        width: 1200,
        height: 630,
        alt: "About Satyam Kumar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Satyam Kumar",
    description:
      "Building Hackerzone | Where AI builders ship. Experience, education, certifications, and skills.",
    images: [aboutOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

const timelineItems: TimelineItem[] = satyamExperience.map((item) => ({
  period: item.period,
  title: `${item.role} — ${item.company}`,
  url: item.url,
  description: item.description ?? "",
}));

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Satyam Kumar",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: personName,
      url: siteUrl,
      jobTitle: "Founder, Hackerzone & Rise",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }}
      />
      <AboutPageClient timelineItems={timelineItems} />
    </>
  );
}
