export type ProjectCategory =
  | "Big Projects / Products"
  | "AI / Hackathon / Product Builds"
  | "Learning, Notes & Practice";

export type ProjectVisibility = "Public" | "Private";

export interface GithubRepo {
  id: number;
  order: number;
  title: string;
  name: string;
  full_name: string;
  description: string;
  category: ProjectCategory;
  visibility: ProjectVisibility;
  language: string | null;
  fork?: boolean;
  statusNote?: string;
  stargazers_count: number | null;
  html_url: string;
  homepage: string | null;
  updatedLabel: string;
  updated_at: string;
}

export interface GitHubOverviewPayload {
  username: string;
  profileUrl: string;
  checkedDate: string;
  publicRepos: number;
  privateRepos: number;
  totalRepositories: number;
  totalPublicStars: number;
  mostStarredRepo: { name: string; stars: number };
  topRepositories: Array<{ name: string; stars: number }>;
  languages: Array<{ language: string; repos: number }>;
  categories: Array<{ category: string; repos: number }>;
  monthlyActivity: Array<{ month: string; repos: number }>;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  issued: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  url?: string;
  description?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export interface LinkedInPostItem {
  id: number;
  timeAgo: string;
  summary: string;
  links?: Array<{ label: string; url: string }>;
  reactions: number;
  comments?: number;
  impressions: number;
}
