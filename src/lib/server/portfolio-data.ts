import "server-only";
import type { GitHubOverviewPayload, GithubRepo } from "@/lib/portfolio-types";
import { computeGitHubOverview, satyamProjects } from "@/lib/satyam-projects";

export async function getGithubRepos(): Promise<GithubRepo[]> {
  return satyamProjects;
}

export async function getGithubOverview(): Promise<GitHubOverviewPayload> {
  return computeGitHubOverview();
}
