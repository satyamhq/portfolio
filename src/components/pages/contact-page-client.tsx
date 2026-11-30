"use client";

import { animate } from "animejs";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ContactForm } from "@/components/portfolio/contact-form";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import {
  emailAddress,
  emailUrl,
  githubUrl,
  linkedinUrl,
} from "@/lib/site-config";

export function ContactPageClient() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }

    const sections = root.querySelectorAll("[data-contact-reveal]");
    animate(sections, {
      opacity: [0, 1],
      translateY: [16, 0],
      stagger: 80,
      duration: 300,
      ease: "outQuad",
    });
  }, []);

  return (
    <div ref={pageRef} className="space-y-6 pb-16">
      <section
        className="border-4 border-black bg-card p-4 shadow-retro-lg sm:p-6 md:p-8"
        data-contact-reveal
      >
        <h1 className="font-pixel text-3xl uppercase sm:text-4xl md:text-5xl">
          Contact
        </h1>
        <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed sm:text-base">
          Fill out the form below to compose your message — submitting redirects
          directly to{" "}
          <Link href={emailUrl} className="font-black underline">
            {emailAddress}
          </Link>{" "}
          in your email client — or connect via LinkedIn and GitHub.
        </p>
      </section>

      <section
        className="border-4 border-black bg-secondary p-6 shadow-retro-lg md:p-8"
        data-contact-reveal
      >
        <h2 className="font-display text-3xl uppercase text-secondary-foreground sm:text-4xl">
          Send a Message
        </h2>
        <div className="mt-5 border-4 border-black bg-background p-4 shadow-retro-md">
          <ContactForm />
        </div>
      </section>

      <section className="space-y-4" data-contact-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Direct Channels
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md">
            <Card.Header>
              <Card.Title className="font-display text-2xl uppercase">
                Email
              </Card.Title>
            </Card.Header>
            <Card.Content className="mt-auto space-y-3">
              <p className="break-all font-bold">{emailAddress}</p>
              <Button
                asChild
                className="w-full border-4 border-black shadow-retro-sm uppercase"
              >
                <Link href={emailUrl}>Email Directly</Link>
              </Button>
            </Card.Content>
          </Card>

          <Card className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md">
            <Card.Header>
              <Card.Title className="font-display text-2xl uppercase">
                LinkedIn
              </Card.Title>
            </Card.Header>
            <Card.Content className="mt-auto space-y-3">
              <p className="font-medium leading-relaxed">
                in/satyamhq · Building Hackerzone | Where AI builders ship.
              </p>
              <Button
                asChild
                variant="secondary"
                className="w-full border-4 border-black shadow-retro-sm uppercase"
              >
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Open LinkedIn
                </Link>
              </Button>
            </Card.Content>
          </Card>

          <Card className="flex h-full flex-col border-4 border-black bg-card shadow-retro-md">
            <Card.Header>
              <Card.Title className="font-display text-2xl uppercase">
                GitHub
              </Card.Title>
            </Card.Header>
            <Card.Content className="mt-auto space-y-3">
              <p className="font-medium leading-relaxed">
                @satyamhq · 31 repositories across products, AI builds &amp;
                learning.
              </p>
              <Button
                asChild
                variant="secondary"
                className="w-full border-4 border-black shadow-retro-sm uppercase"
              >
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Open GitHub
                </Link>
              </Button>
            </Card.Content>
          </Card>
        </div>
      </section>
    </div>
  );
}
