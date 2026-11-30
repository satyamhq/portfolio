import type { Metadata } from "next";
import { ProjectPageClient } from "@/components/pages/project-page-client";
import { getGithubRepos } from "@/lib/server/portfolio-data";
import { personName, siteUrl } from "@/lib/site-config";

const projectOgImageUrl = `${siteUrl}/project/opengraph-image`;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All 31 GitHub repositories by Satyam Kumar (@satyamhq) — Big Projects/Products, AI/Hackathon builds, and Learning/Practice.",
  alternates: {
    canonical: "/project",
  },
  keywords: [
    "Satyam Kumar projects",
    "satyamhq",
    "Superrank",
    "Hackerzone",
    "JoinRise",
    "Curely",
    "Flow OS",
    "DeepFakeAI",
  ],
  openGraph: {
    title: "Projects by Satyam Kumar",
    description:
      "31 repositories — 22 Public · 9 Private. Sorted by biggest projects first.",
    url: `${siteUrl}/project`,
    type: "website",
    images: [
      {
        url: projectOgImageUrl,
        width: 1200,
        height: 630,
        alt: "Satyam Kumar Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects by Satyam Kumar",
    description:
      "31 repositories — 22 Public · 9 Private. Sorted by biggest projects first.",
    images: [projectOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default async function ProjectPage() {
  const repos = await getGithubRepos();

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects by Satyam Kumar",
    url: `${siteUrl}/project`,
    description: "31 repositories across products, AI builds, and learning.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: repos.map((repo, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: repo.html_url,
        item: {
          "@type": "SoftwareSourceCode",
          name: repo.title,
          codeRepository: repo.html_url,
          description: repo.description,
          programmingLanguage: repo.language ?? "Unspecified",
          author: {
            "@type": "Person",
            name: personName,
            url: siteUrl,
          },
          dateModified: repo.updated_at,
        },
      })),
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/project`,
      },
    ],
  };

  return (
    <div className="space-y-6 pb-16">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectsJsonLd) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <section className="border-4 border-black bg-card p-4 shadow-retro-lg sm:p-6 md:p-8">
        <h1 className="font-pixel text-3xl uppercase sm:text-4xl md:text-5xl">
          Projects
        </h1>
        <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed sm:text-base">
          31 repositories by @satyamhq (22 Public · 9 Private) — checked 30 Nov
          2026 and sorted by biggest projects first.
        </p>
      </section>

      <ProjectPageClient initialRepos={repos} />
    </div>
  );
}
