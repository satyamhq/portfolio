"use client";

import { animate } from "animejs";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  AboutTimeline,
  type TimelineItem,
} from "@/components/portfolio/about-timeline";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Github, Linkedin, Mail } from "@/components/retroui/icons";
import {
  satyamCertifications,
  satyamEducation,
  satyamLinkedInPosts,
  satyamProfile,
  satyamSkills,
} from "@/lib/satyam-profile";
import {
  emailUrl,
  githubUrl,
  linkedinUrl,
  profileImagePath,
} from "@/lib/site-config";

type AboutPageClientProps = {
  timelineItems: TimelineItem[];
};

export function AboutPageClient({ timelineItems }: AboutPageClientProps) {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = aboutRef.current;
    if (!root) {
      return;
    }

    const revealTargets = root.querySelectorAll("[data-about-reveal]");

    animate(revealTargets, {
      opacity: [0, 1],
      translateY: [18, 0],
      stagger: 70,
      duration: 320,
      ease: "outQuad",
    });
  }, []);

  return (
    <div ref={aboutRef} className="space-y-8 pb-16">
      <section
        className="border-4 border-black bg-card p-6 shadow-retro-lg md:p-8"
        data-about-reveal
      >
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-xs border-4 border-black bg-primary p-3 shadow-retro-md">
            <div className="border-4 border-black bg-card p-0">
              <Image
                src={profileImagePath}
                alt={satyamProfile.name}
                width={400}
                height={400}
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

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="retro-badge">{satyamProfile.location}</span>
              <span className="border-2 border-black bg-secondary px-2 py-1 text-xs font-black uppercase text-secondary-foreground shadow-retro-sm">
                {satyamProfile.pronouns}
              </span>
              <span className="border-2 border-black bg-muted px-2 py-1 text-xs font-black uppercase shadow-retro-sm">
                {satyamProfile.linkedinFollowers} LinkedIn Followers ·{" "}
                {satyamProfile.linkedinConnections} Connections
              </span>
            </div>

            <h1 className="mt-3 font-pixel text-3xl uppercase sm:text-4xl md:text-5xl">
              {satyamProfile.name}
            </h1>
            <p className="mt-2 font-display text-lg uppercase text-primary sm:text-xl">
              {satyamProfile.headline}
            </p>

            <div className="mt-4 space-y-3 text-sm font-medium leading-relaxed sm:text-base md:text-lg">
              <p>{satyamProfile.heroSummary}</p>
              <p className="border-l-4 border-black pl-3 font-bold">
                {satyamProfile.aboutQuote}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
              >
                <Link href="/project">Explore Projects (31)</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
              >
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-4 border-black bg-primary p-6 shadow-retro-lg md:p-8"
        data-about-reveal
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase text-primary-foreground sm:text-4xl">
            Experience
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href={linkedinUrl} target="_blank" rel="noreferrer noopener">
              View on LinkedIn
            </Link>
          </Button>
        </div>
        <AboutTimeline items={timelineItems} />
      </section>

      <section className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Education
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {satyamEducation.map((edu) => (
            <Card
              key={edu.school}
              className="border-4 border-black bg-card shadow-retro-md"
            >
              <Card.Header>
                <span className="retro-badge w-max text-xs">{edu.period}</span>
                <Card.Title className="mt-2 font-display text-2xl uppercase">
                  {edu.school}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="font-bold">{edu.degree}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section id="certifications" className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Licenses &amp; Certifications ({satyamCertifications.length})
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {satyamCertifications.map((cert) => (
            <Card
              key={cert.id}
              className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md"
            >
              <Card.Header>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="retro-badge text-[10px] sm:text-xs">
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-black uppercase text-muted-foreground">
                    Issued {cert.issued}
                  </span>
                </div>
                <Card.Title className="mt-2 font-display text-xl uppercase">
                  {cert.title}
                </Card.Title>
                <Card.Description className="mt-1 break-all font-mono text-xs">
                  Credential ID: {cert.credentialId}
                </Card.Description>
              </Card.Header>
              <Card.Content className="mt-auto space-y-3 pt-0">
                {cert.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={`${cert.id}-${skill}`}
                        className="border-2 border-black bg-muted px-2 py-0.5 text-[10px] font-black uppercase"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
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

      <section className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Skills ({satyamSkills.length})
        </h2>
        <Card className="border-4 border-black bg-card shadow-retro-md">
          <Card.Content className="pt-6">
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
      </section>

      <section className="space-y-4" data-about-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            LinkedIn Activity ({satyamLinkedInPosts.length} Posts)
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href={linkedinUrl} target="_blank" rel="noreferrer noopener">
              View Activity on LinkedIn
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {satyamLinkedInPosts.map((post) => (
            <Card
              key={post.id}
              className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md"
            >
              <Card.Header>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="retro-badge text-[10px]">
                    {post.timeAgo}
                  </span>
                  <span className="text-xs font-black uppercase text-muted-foreground">
                    {post.reactions} reactions
                    {post.comments ? ` · ${post.comments} comments` : ""} ·{" "}
                    {post.impressions.toLocaleString()} impressions
                  </span>
                </div>
                <Card.Title className="mt-3 text-base font-bold leading-relaxed sm:text-lg">
                  {post.summary}
                </Card.Title>
              </Card.Header>
              {post.links && post.links.length > 0 ? (
                <Card.Content className="mt-auto flex flex-wrap gap-2 pt-0">
                  {post.links.map((link) => (
                    <Button
                      key={link.url}
                      asChild
                      variant="secondary"
                      className="border-4 border-black text-xs shadow-retro-sm uppercase"
                    >
                      <Link
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.label}
                      </Link>
                    </Button>
                  ))}
                </Card.Content>
              ) : null}
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
