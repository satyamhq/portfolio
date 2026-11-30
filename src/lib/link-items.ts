import {
  emailAddress,
  emailUrl,
  githubUrl,
  hackerzoneUrl,
  linkedinUrl,
  riseUrl,
  superrankUrl,
} from "@/lib/site-config";

export interface LinkItem {
  href: string;
  name: string;
  description: string;
  ctaLabel: string;
}

export const links: LinkItem[] = [
  {
    href: githubUrl,
    name: "GitHub",
    description: "31 repositories — 22 public & 9 private projects (@satyamhq)",
    ctaLabel: "Open GitHub",
  },
  {
    href: linkedinUrl,
    name: "LinkedIn",
    description: "Building Hackerzone | Where AI builders ship.",
    ctaLabel: "Open LinkedIn",
  },
  {
    href: hackerzoneUrl,
    name: "Hackerzone",
    description: "Where AI builders ship. AI hackathon platform",
    ctaLabel: "Visit Hackerzone",
  },
  {
    href: riseUrl,
    name: "Rise (JoinRise)",
    description: "Rise is the Career Network for the AI Economy",
    ctaLabel: "Visit Rise",
  },
  {
    href: superrankUrl,
    name: "Superrank",
    description:
      "Ratings & reviews for AI models, agents, benchmarks, companies & people",
    ctaLabel: "Visit Superrank",
  },
  {
    href: emailUrl,
    name: "Email",
    description: emailAddress,
    ctaLabel: "Send Email",
  },
];
