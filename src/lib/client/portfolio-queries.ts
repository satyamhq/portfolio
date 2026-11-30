"use client";

import { useQuery } from "@tanstack/react-query";
import type { GitHubOverviewPayload, GithubRepo } from "@/lib/portfolio-types";

const TWELVE_HOURS_MS = 1000 * 60 * 60 * 12;

export function usePortfolioReposQuery(initialData?: GithubRepo[]) {
  return useQuery({
    queryKey: ["portfolio", "repos", "satyamhq"],
    queryFn: async (): Promise<GithubRepo[]> => {
      const res = await fetch("/api/portfolio/repos");
      if (!res.ok) throw new Error("Failed to fetch repos");
      return res.json() as Promise<GithubRepo[]>;
    },
    staleTime: TWELVE_HOURS_MS,
    refetchOnMount: false,
    refetchOnReconnect: false,
    initialData,
  });
}

export function usePortfolioGitHubOverviewQuery(
  initialData?: GitHubOverviewPayload | null,
) {
  return useQuery({
    queryKey: ["portfolio", "github-overview", "satyamhq"],
    queryFn: async (): Promise<GitHubOverviewPayload | null> => {
      const res = await fetch("/api/portfolio/github-overview");
      if (!res.ok) throw new Error("Failed to fetch github overview");
      return res.json() as Promise<GitHubOverviewPayload | null>;
    },
    staleTime: TWELVE_HOURS_MS,
    refetchOnMount: false,
    refetchOnReconnect: false,
    initialData,
  });
}
