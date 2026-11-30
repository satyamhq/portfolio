"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { HeroFloatingBadges } from "@/components/portfolio/hero-floating-badges";
import { HyperNameReveal } from "@/components/portfolio/hyper-name-reveal";
import { StatsMarquee } from "@/components/portfolio/stats-marquee";
import { BentoCard, BentoGrid } from "@/components/retroui/Bento";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Github, Linkedin, Mail } from "@/components/retroui/icons";
import { links } from "@/lib/link-items";
import type { GitHubOverviewPayload, GithubRepo } from "@/lib/portfolio-types";
import {
  satyamCertifications,
  satyamEducation,
  satyamExperience,
  satyamProfile,
  satyamSkills,
} from "@/lib/satyam-profile";
import {
  emailAddress,
  emailUrl,
  githubUrl,
  linkedinUrl,
  profileImagePath,
  siteHost,
  superrankUrl,
} from "@/lib/site-config";

const GithubOverviewBento = dynamic(
  () =>
    import("@/components/portfolio/github-overview-bento").then(
      (m) => m.GithubOverviewBento,
    ),
  { ssr: false },
);

const ProjectsGrid = dynamic(
  () =>
    import("@/components/portfolio/projects-grid").then((m) => m.ProjectsGrid),
  { ssr: false },
);

type HomePageClientProps = {
  initialRepos?: GithubRepo[];
  initialGitHubOverview?: GitHubOverviewPayload | null;
};

export function HomePageClient({
  initialRepos,
  initialGitHubOverview,
}: HomePageClientProps) {
  const githubOverview = initialGitHubOverview ?? null;

  return (
    <div className="-mt-3 space-y-8 pb-16 sm:mt-0 sm:space-y-14">
      <StatsMarquee />

      <section
        className="relative overflow-visible border-4 border-black bg-card shadow-retro-lg"
        data-home-reveal
      >
        <div
          aria-hidden
          className="retro-stripes pointer-events-none absolute inset-0 opacity-20"
        />
        <div className="hidden sm:block">
          <HeroFloatingBadges />
        </div>

        <div className="relative z-10 overflow-hidden border-4 border-black bg-card">
          <div className="flex items-center justify-between border-b-4 border-black bg-[#d7d7d7] px-2 py-2 text-black sm:px-3 dark:bg-[#2f2f2f] dark:text-white">
            <p className="font-pixel text-[11px] font-black sm:text-xs">
              {siteHost}
            </p>
            <div className="flex gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#ffd146] text-[#5c3d00] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                -
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#52d46b] text-[#0d4f1a] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                +
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#ff6e6e] text-[#6b1010] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                x
              </span>
            </div>
          </div>

          <div className="grid gap-4 p-2 sm:gap-6 sm:p-5 md:grid-cols-[1.2fr_0.8fr] md:gap-8 md:p-10">
            <div className="order-2 space-y-4 md:order-1 md:space-y-6">
              <h1 className="font-display uppercase leading-[1.1]">
                <span className="block text-[clamp(0.95rem,6vw,2.5rem)] sm:text-[clamp(1.7rem,5.2vw,3.8rem)]">
                  Hey There! I&apos;M
                </span>
                <span className="mt-1 block text-[clamp(1.05rem,8vw,3rem)] sm:text-[clamp(1.8rem,5.6vw,4.4rem)]">
                  <span className="retro-curve-underline">
                    <HyperNameReveal text="Satyam Kumar." />
                  </span>
                </span>
              </h1>
              <div className="max-w-2xl space-y-2 border-l-4 border-black pl-3 sm:pl-4">
                <p className="text-xs font-medium leading-relaxed sm:text-sm md:text-lg">
                  {satyamProfile.heroSummary}
                </p>
                <p className="text-xs font-bold uppercase text-muted-foreground sm:text-sm">
                  {satyamProfile.aboutQuote}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="w-full border-4 border-black px-4 py-2 text-sm font-black uppercase tracking-wide shadow-retro retro-press sm:w-auto sm:px-6 sm:py-3 sm:text-base"
                >
                  <Link href="/contact">Contact Me</Link>
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  asChild
                  className="w-full border-4 border-black px-4 py-2 text-sm font-black uppercase tracking-wide shadow-retro retro-press sm:w-auto sm:px-6 sm:py-3 sm:text-base"
                >
                  <Link href="/project">View Projects (31)</Link>
                </Button>
              </div>
            </div>

            <div className="order-1 mx-auto w-full max-w-56 border-4 border-black bg-primary p-2 shadow-retro-md sm:max-w-xs sm:p-3 md:order-2 md:max-w-sm">
              <div className="border-4 border-black bg-card p-0">
                <Image
                  src={profileImagePath}
                  alt={satyamProfile.name}
                  width={400}
                  height={400}
                  loading="eager"
                  priority
                  fetchPriority="high"
                  quality={75}
                  sizes="(max-width: 640px) 224px, (max-width: 768px) 320px, 384px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-3">
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="retro-social-icon"
                  aria-label="GitHub profile"
                >
                  <Github className="h-4 w-4" />
                </Link>
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="retro-social-icon"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>
                <Link
                  href={emailUrl}
                  className="retro-social-icon"
                  aria-label="Email Satyam Kumar"
                >
                  <Mail className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            Experience &amp; Ventures
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full sm:w-auto uppercase"
          >
            <Link href="/about">Full Profile</Link>
          </Button>
        </div>

        <BentoGrid>
          {satyamExperience.map((item) => (
            <BentoCard
              key={item.company}
              className="min-h-44 h-full sm:col-span-1 lg:col-span-2 flex flex-col justify-between"
            >
              <div>
                <span className="retro-badge text-[10px] sm:text-xs">
                  {item.period}
                </span>
                <p className="mt-3 font-display text-xl uppercase sm:text-2xl">
                  {item.role} · {item.company}
                </p>
                {item.description ? (
                  <p className="mt-2 text-sm font-medium leading-relaxed">
                    {item.description}
                  </p>
                ) : null}
              </div>
              {item.url ? (
                <div className="mt-4">
                  <Button
                    asChild
                    variant="secondary"
                    className="border-4 border-black text-xs shadow-retro-sm uppercase"
                  >
                    <Link
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Visit Website
                    </Link>
                  </Button>
                </div>
              ) : null}
            </BentoCard>
          ))}

          <BentoCard className="min-h-44 h-full sm:col-span-1 lg:col-span-2 flex flex-col justify-between">
            <div>
              <span className="retro-badge text-[10px] sm:text-xs">
                Flagship Product
              </span>
              <p className="mt-3 font-display text-xl uppercase sm:text-2xl">
                Superrank
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed">
                Ratings &amp; reviews for AI models, agents, benchmarks,
                companies &amp; people.
              </p>
            </div>
            <div className="mt-4">
              <Button
                asChild
                variant="secondary"
                className="border-4 border-black text-xs shadow-retro-sm uppercase"
              >
                <Link
                  href={superrankUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Visit superrank.tech
                </Link>
              </Button>
            </div>
          </BentoCard>

          {satyamEducation.map((edu) => (
            <BentoCard
              key={edu.school}
              className="min-h-44 h-full sm:col-span-1 lg:col-span-2 flex flex-col justify-between"
            >
              <div>
                <span className="retro-badge text-[10px] sm:text-xs">
                  Education · {edu.period}
                </span>
                <p className="mt-3 font-display text-xl uppercase sm:text-2xl">
                  {edu.school}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed">
                  {edu.degree}
                </p>
              </div>
              <p className="mt-4 text-xs font-black uppercase text-muted-foreground">
                Location: {satyamProfile.location}
              </p>
            </BentoCard>
          ))}
        </BentoGrid>
      </section>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl uppercase sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-1 text-xs font-bold uppercase text-muted-foreground sm:text-sm">
              Sorted by biggest projects first · 31 repositories total
            </p>
          </div>
          <Button
            asChild
            variant="secondary"
            className="w-full sm:w-auto uppercase"
          >
            <Link href="/project">View All (31)</Link>
          </Button>
        </div>
        <ProjectsGrid compact limit={6} initialRepos={initialRepos} />
      </section>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            GitHub Overview
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href={githubUrl} target="_blank" rel="noreferrer noopener">
              View Full GitHub Profile
            </Link>
          </Button>
        </div>
        <p className="font-bold uppercase text-muted-foreground">
          31 repositories (22 Public · 9 Private), public stars, languages, and
          project breakdown.
        </p>
        <GithubOverviewBento stats={githubOverview} />
      </section>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            Skills &amp; Certifications
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full sm:w-auto uppercase"
          >
            <Link href="/about#certifications">All 10 Certifications</Link>
          </Button>
        </div>

        <Card className="border-4 border-black bg-card shadow-retro-md">
          <Card.Header>
            <Card.Title className="font-display text-xl uppercase sm:text-2xl">
              Skills ({satyamSkills.length})
            </Card.Title>
          </Card.Header>
          <Card.Content>
            <div className="flex flex-wrap gap-2">
              {satyamSkills.map((skill) => (
                <span
                  key={skill}
                  className="border-2 border-black bg-muted px-3 py-1.5 text-xs font-black uppercase shadow-retro-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card.Content>
        </Card>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {satyamCertifications.slice(0, 4).map((cert) => (
            <Card
              key={cert.id}
              className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md"
            >
              <Card.Header>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="retro-badge text-[10px]">{cert.issuer}</span>
                  <span className="text-xs font-black uppercase text-muted-foreground">
                    Issued {cert.issued}
                  </span>
                </div>
                <Card.Title className="mt-2 font-display text-xl uppercase">
                  {cert.title}
                </Card.Title>
                <Card.Description className="mt-1 break-all font-mono text-xs">
                  ID: {cert.credentialId}
                </Card.Description>
              </Card.Header>
              <Card.Content className="mt-auto pt-0">
                <Button
                  asChild
                  variant="secondary"
                  className="w-full border-4 border-black text-xs shadow-retro-sm uppercase sm:w-auto"
                >
                  <Link
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Verify Credential
                  </Link>
                </Button>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Connect Hub
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <Card
              key={item.href}
              className="flex h-full w-full flex-col border-4 border-black bg-card shadow-retro-md retro-press"
            >
              <Card.Header className="min-h-32 flex-1">
                <Card.Title className="font-display text-xl uppercase">
                  {item.name}
                </Card.Title>
                <Card.Description className="mt-2 text-sm leading-relaxed sm:text-base">
                  {item.description}
                </Card.Description>
              </Card.Header>
              <Card.Content className="pt-0">
                <Button
                  asChild
                  className="w-full border-4 border-black shadow-retro-sm uppercase"
                >
                  <Link
                    href={item.href}
                    target={
                      item.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noreferrer noopener"
                    }
                  >
                    {item.ctaLabel}
                  </Link>
                </Button>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section
        className="border-4 border-black bg-primary p-6 shadow-retro-lg sm:p-8 md:p-10"
        data-home-reveal
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl uppercase text-primary-foreground sm:text-4xl md:text-5xl">
              Let&apos;s Connect
            </h2>
            <p className="max-w-xl text-sm font-medium leading-relaxed text-primary-foreground/95 sm:text-base">
              Reach out directly via the contact form (redirects to{" "}
              {emailAddress}) or connect on LinkedIn and GitHub.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="w-full border-4 border-black bg-card text-card-foreground px-6 py-3 font-black uppercase shadow-retro retro-press sm:w-auto"
            >
              <Link href="/contact">Contact Form</Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="w-full border-4 border-black px-6 py-3 font-black uppercase shadow-retro retro-press sm:w-auto"
            >
              <Link
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
