import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LinkedInPostItem,
} from "@/lib/portfolio-types";
import { hackerzoneUrl, riseUrl } from "@/lib/site-config";

export const satyamProfile = {
  name: "Satyam Kumar",
  pronouns: "He/Him",
  headline: "Building Hackerzone | Where AI builders ship.",
  heroSummary:
    "Building at the intersection of AI, technology, and communities. Leading Hackerzone to empower global builders.",
  aboutQuote: "Organizing human intelligence to power the AI economy.",
  location: "India",
  language: "English",
  email: "satyam31sk@gmail.com",
  linkedinFollowers: "5,639",
  linkedinConnections: "500+",
  linkedinPostsCount: 8,
  checkedDate: "30 Nov 2026",
} as const;

export const satyamExperience: ExperienceItem[] = [
  {
    role: "Founder",
    company: "Rise",
    period: "Sep 2026 – Present · 3 mos",
    url: riseUrl,
    description: "Rise is the Career Network for the AI Economy.",
  },
  {
    role: "Founder · Full-time",
    company: "Hackerzone — Where AI Builders Ship",
    period: "Jan 2026 – Present · 11 mos",
    url: hackerzoneUrl,
    description: "Where AI builders ship. AI hackathon platform.",
  },
];

export const satyamEducation: EducationItem[] = [
  {
    school: "Lovely Professional University",
    degree: "B.Tech, Computer Science",
    period: "2025–2029",
  },
];

export const satyamCertifications: CertificationItem[] = [
  {
    id: 1,
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    issued: "Apr 2026",
    credentialId: "38m7f2if3crd",
    credentialUrl: "https://verify.skilljar.com/c/38m7f2if3crd",
    skills: [],
  },
  {
    id: 2,
    title: "Programming with JavaScript",
    issuer: "Meta",
    issued: "Feb 2026",
    credentialId: "181ZTYSWMNW5",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/181ZTYSWMNW5",
    skills: ["JavaScript"],
  },
  {
    id: 3,
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    issued: "Jan 2026",
    credentialId: "CYAPZ7X28IRK",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/CYAPZ7X28IRK",
    skills: ["HTML", "CSS"],
  },
  {
    id: 4,
    title: "Version Control",
    issuer: "Meta",
    issued: "Jan 2026",
    credentialId: "7CR28Y1XZIOL",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/7CR28Y1XZIOL",
    skills: ["Git", "Version Control", "GitHub"],
  },
  {
    id: 5,
    title: "Crash Course on Python",
    issuer: "Google",
    issued: "Nov 2025",
    credentialId: "7HH1JUIJ5519",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/7HH1JUIJ5519",
    skills: ["Python"],
  },
  {
    id: 6,
    title: "Python (Basic)",
    issuer: "HackerRank",
    issued: "Nov 2025",
    credentialId: "E0135594A97D",
    credentialUrl: "https://www.hackerrank.com/certificates/e0135594a97d",
    skills: ["Python"],
  },
  {
    id: 7,
    title: "Excel Essential Training (Microsoft 365)",
    issuer: "LinkedIn",
    issued: "Nov 2025",
    credentialId:
      "f07598c5d6e2e154f6671436d671fbcc104e41105987af1ba2fd7d71991b26a5",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/f07598c5d6e2e154f6671436d671fbcc104e41105987af1ba2fd7d71991b26a5/?trk=share_certificate",
    skills: ["Microsoft Excel"],
  },
  {
    id: 8,
    title: "Communication Foundations",
    issuer: "LinkedIn",
    issued: "Nov 2025",
    credentialId:
      "53eaabf2bdf53529ab9a57696be8c8152f272282f15eca7f7ec286e776eb6eb0",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/53eaabf2bdf53529ab9a57696be8c8152f272282f15eca7f7ec286e776eb6eb0/?trk=share_certificate",
    skills: [],
  },
  {
    id: 9,
    title: "Building Positive Attitude",
    issuer: "Tech Veda",
    issued: "Oct 2025",
    credentialId: "TV/OCT25/BPA/A295",
    credentialUrl:
      "https://drive.google.com/file/d/1qrhQVU4C-EXqpG8F9gyOxiQs07IW8eo4/view?usp=sharing",
    skills: [],
  },
  {
    id: 10,
    title: "Leadership Foundations",
    issuer: "LinkedIn",
    issued: "Oct 2025",
    credentialId:
      "247325eba0f85f3e3cccb46081ba68471043a9f40ccf34c3dba69c9074132e49",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/247325eba0f85f3e3cccb46081ba68471043a9f40ccf34c3dba69c9074132e49/",
    skills: ["Leadership"],
  },
];

export const satyamSkills: string[] = [
  "Team Leadership",
  "Full-Stack Development",
  "Software Development",
  "GitHub",
  "Git",
  "Version Control",
  "MySQL",
  "SQL",
  "DBMS",
  "Project Management",
  "Linux System Administration",
  "Java",
  "C#",
  "C++",
  "C (Programming Language)",
  "Python",
  "JavaScript",
  "CSS",
  "HTML",
  "Microsoft Excel",
  "Leadership",
  "Time Management",
];

export const satyamLinkedInPosts: LinkedInPostItem[] = [
  {
    id: 1,
    timeAgo: "4 weeks ago",
    summary:
      "Trying Sarvam AI, impressed by Indian AI work. #sarvamai #indianai",
    reactions: 55,
    impressions: 2548,
  },
  {
    id: 2,
    timeAgo: "2 months ago",
    summary: '"Better Input, Better Output" research (10-page doc)',
    links: [{ label: "Research Doc", url: "https://lnkd.in/dTSYTkfF" }],
    reactions: 36,
    impressions: 888,
  },
  {
    id: 3,
    timeAgo: "3 months ago",
    summary: "Applied for Shark Tank India Season 6",
    reactions: 24,
    comments: 6,
    impressions: 1915,
  },
  {
    id: 4,
    timeAgo: "8 months ago",
    summary: "AI Agent Computer Interfaces (ACI) replacing GUIs",
    reactions: 71,
    comments: 1,
    impressions: 1026,
  },
  {
    id: 5,
    timeAgo: "9 months ago",
    summary: "Agri1 hackathon project: AI farming assistant.",
    links: [
      { label: "Demo", url: "https://lnkd.in/da_PrVir" },
      { label: "GitHub", url: "https://lnkd.in/gKvJQjaF" },
    ],
    reactions: 11,
    impressions: 1021,
  },
  {
    id: 6,
    timeAgo: "9 months ago",
    summary: "Completed Programming with JavaScript (Meta/Coursera).",
    links: [{ label: "Certificate", url: "https://lnkd.in/d3GcN76r" }],
    reactions: 79,
    impressions: 1324,
  },
  {
    id: 7,
    timeAgo: "10 months ago",
    summary: "Started documenting learning on GitHub",
    links: [{ label: "GitHub", url: "https://lnkd.in/gj4_wtD4" }],
    reactions: 73,
    comments: 1,
    impressions: 1305,
  },
  {
    id: 8,
    timeAgo: "11 months ago",
    summary: "Arduino greenhouse climate control, ECE-279.",
    links: [
      { label: "GitHub", url: "https://lnkd.in/dVya9Tb7" },
      { label: "Research", url: "https://lnkd.in/dUqYmKJV" },
    ],
    reactions: 28,
    impressions: 1852,
  },
];
