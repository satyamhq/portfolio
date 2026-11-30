import type { Metadata } from "next";
import { HomePageClient } from "@/components/portfolio/home-page-client";
import { getGithubOverview, getGithubRepos } from "@/lib/server/portfolio-data";
import {
  emailUrl,
  githubUrl,
  hackerzoneUrl,
  linkedinUrl,
  ogImageUrl,
  personName,
  riseUrl,
  siteUrl,
  superrankUrl,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: "Satyam Kumar | Building Hackerzone",
  },
  description:
    "Building at the intersection of AI, technology, and communities. Leading Hackerzone to empower global builders.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Satyam Kumar",
    "satyamhq",
    "Hackerzone",
    "Rise",
    "Superrank",
    "AI Builders",
    "Portfolio",
  ],
  openGraph: {
    title: "Satyam Kumar | Building Hackerzone",
    description:
      "Building at the intersection of AI, technology, and communities. Leading Hackerzone to empower global builders.",
    url: siteUrl,
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Satyam Kumar Portfolio Home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: personName,
    description:
      "Building at the intersection of AI, technology, and communities. Leading Hackerzone to empower global builders.",
    images: [ogImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default async function HomePage() {
  const [initialRepos, initialGitHubOverview] = await Promise.all([
    getGithubRepos(),
    getGithubOverview(),
  ]);

  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Satyam Kumar Portfolio",
    url: siteUrl,
    description:
      "Building at the intersection of AI, technology, and communities. Leading Hackerzone to empower global builders.",
    mainEntity: {
      "@type": "Person",
      name: personName,
      url: siteUrl,
      email: emailUrl,
      sameAs: [githubUrl, linkedinUrl, hackerzoneUrl, riseUrl, superrankUrl],
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homepageJsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <HomePageClient
        initialRepos={initialRepos}
        initialGitHubOverview={initialGitHubOverview}
      />
    </>
  );
}
