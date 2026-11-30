"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ResponsiveTagFilter } from "@/components/portfolio/responsive-tag-filter";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Input } from "@/components/retroui/Input";
import { Search } from "@/components/retroui/icons";
import { usePortfolioReposQuery } from "@/lib/client/portfolio-queries";
import type { GithubRepo } from "@/lib/portfolio-types";
import {
  type ProjectSortOption,
  useProjectsStore,
} from "@/store/projects-store";

const PROJECT_SKELETON_KEYS = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
const CATEGORY_FILTERS = [
  "All",
  "Big Projects / Products",
  "AI / Hackathon / Product Builds",
  "Learning, Notes & Practice",
] as const;

function ProjectsSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PROJECT_SKELETON_KEYS.map((key) => (
        <Card
          key={key}
          className="border-4 border-black bg-card p-4 shadow-retro-md"
        >
          <div className="space-y-3 animate-pulse">
            <div className="h-5 w-2/3 border-2 border-black bg-muted" />
            <div className="h-4 w-full border-2 border-black bg-muted" />
            <div className="h-4 w-5/6 border-2 border-black bg-muted" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 border-2 border-black bg-muted" />
              <div className="h-8 border-2 border-black bg-muted" />
              <div className="h-8 border-2 border-black bg-muted" />
            </div>
            <div className="h-10 w-full border-2 border-black bg-muted" />
          </div>
        </Card>
      ))}
    </div>
  );
}

type ProjectsGridProps = {
  compact?: boolean;
  limit?: number;
  initialRepos?: GithubRepo[];
};

export function ProjectsGrid({
  compact = false,
  limit = 6,
  initialRepos,
}: ProjectsGridProps) {
  const PAGE_SIZE = 9;
  const {
    data: repos = [],
    isLoading,
    isError,
  } = usePortfolioReposQuery(initialRepos);

  const query = useProjectsStore((state) => state.query);
  const selectedCategory = useProjectsStore((state) => state.selectedCategory);
  const selectedLanguage = useProjectsStore((state) => state.selectedLanguage);
  const sortBy = useProjectsStore((state) => state.sortBy);
  const setQuery = useProjectsStore((state) => state.setQuery);
  const setSelectedCategory = useProjectsStore(
    (state) => state.setSelectedCategory,
  );
  const setSelectedLanguage = useProjectsStore(
    (state) => state.setSelectedLanguage,
  );
  const setSortBy = useProjectsStore((state) => state.setSortBy);

  const languageTags = useMemo(() => {
    const counts = new Map<string, number>();

    for (const repo of repos) {
      const lang = repo.language?.trim();
      if (!lang) continue;
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }

    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);

    return ["All", ...sorted];
  }, [repos]);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filteredRepos = repos.filter((repo) => {
      if (compact) return true;

      const byCategory =
        selectedCategory === "All" || repo.category === selectedCategory;

      const byLanguage =
        selectedLanguage === "All" ||
        (repo.language ?? "").toLowerCase() === selectedLanguage.toLowerCase();

      const haystack =
        `${repo.title} ${repo.name} ${repo.description} ${repo.category} ${repo.visibility} ${repo.language ?? ""}`.toLowerCase();

      return byCategory && byLanguage && haystack.includes(text);
    });

    return [...filteredRepos].sort((a, b) => {
      if (compact || sortBy === "biggest") {
        return a.order - b.order;
      }
      if (sortBy === "stars-desc") {
        return (b.stargazers_count ?? -1) - (a.stargazers_count ?? -1);
      }
      if (sortBy === "name-asc") {
        return a.title.localeCompare(b.title);
      }
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    });
  }, [repos, query, selectedCategory, selectedLanguage, sortBy, compact]);

  const visible = compact ? filtered.slice(0, limit) : filtered;
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (value: string) => {
    setCurrentPage(1);
    setQuery(value);
  };

  const handleCategoryChange = (value: string) => {
    setCurrentPage(1);
    setSelectedCategory(value);
  };

  const handleLanguageChange = (value: string) => {
    setCurrentPage(1);
    setSelectedLanguage(value);
  };

  const handleSortChange = (value: ProjectSortOption) => {
    setCurrentPage(1);
    setSortBy(value);
  };

  const totalPages = compact
    ? 1
    : Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = compact
    ? visible
    : visible.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section className="space-y-6">
      {!compact ? (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search projects, repositories, languages, keywords..."
              className="w-full border-4 border-black bg-card pl-11 py-3 font-bold shadow-retro"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "secondary"}
                onClick={() => handleCategoryChange(cat)}
                className="border-4 border-black px-3 py-1.5 text-xs shadow-retro-sm uppercase"
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_16rem] xl:items-start">
            <div className="min-w-0">
              <ResponsiveTagFilter
                tags={languageTags}
                selectedTag={selectedLanguage}
                onSelect={handleLanguageChange}
                maxVisible={6}
              />
            </div>
            <div className="w-full">
              <select
                value={sortBy}
                onChange={(event) =>
                  handleSortChange(event.target.value as ProjectSortOption)
                }
                className="h-11 w-full border-4 border-black bg-card px-3 font-black uppercase shadow-retro"
                aria-label="Sort projects"
              >
                <option value="biggest">Biggest Projects First</option>
                <option value="recent">Most Recent</option>
                <option value="stars-desc">Stars: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
              </select>
            </div>
          </div>
        </div>
      ) : null}

      {isLoading && repos.length === 0 ? <ProjectsSkeletonGrid /> : null}

      {isError && repos.length === 0 ? (
        <div className="border-4 border-black bg-destructive p-5 font-black uppercase text-destructive-foreground shadow-retro-md">
          Failed to load project data right now.
        </div>
      ) : null}

      {repos.length > 0 ? (
        <AnimatePresence mode="popLayout">
          <motion.div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            layout
          >
            {paginated.map((repo, index) => (
              <motion.div
                key={repo.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ delay: Math.min(index * 0.03, 0.24) }}
              >
                <Card className="flex h-full w-full flex-col border-4 border-black shadow-retro-md hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                  <Card.Header
                    className={
                      compact ? "min-h-0 flex-1" : "min-h-40 flex-1 sm:min-h-44"
                    }
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`border-2 border-black px-2 py-0.5 text-[10px] font-black uppercase shadow-retro-sm ${
                          repo.visibility === "Public"
                            ? "bg-accent text-accent-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {repo.visibility}
                      </span>
                      {repo.fork ? (
                        <span className="border-2 border-black bg-muted px-2 py-0.5 text-[10px] font-black uppercase">
                          Fork
                        </span>
                      ) : null}
                      {repo.statusNote ? (
                        <span className="border-2 border-black bg-primary px-2 py-0.5 text-[10px] font-black uppercase text-primary-foreground">
                          {repo.statusNote}
                        </span>
                      ) : null}
                    </div>
                    <Card.Title className="font-display text-xl uppercase">
                      {repo.title}
                    </Card.Title>
                    <p className="mt-0.5 break-all font-mono text-xs font-bold text-muted-foreground">
                      {repo.full_name}
                    </p>
                    <Card.Description
                      className={
                        compact
                          ? "mt-2 text-sm leading-relaxed line-clamp-3"
                          : "mt-2 text-sm leading-relaxed sm:text-base"
                      }
                    >
                      {repo.description}
                    </Card.Description>
                  </Card.Header>

                  <Card.Content className="mt-auto flex flex-col gap-3 pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="retro-badge text-[10px]">
                        {repo.category}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[10px] font-black uppercase">
                      <span className="min-w-0 border-2 border-black bg-muted px-2 py-1 text-center">
                        <span className="block truncate text-muted-foreground">
                          Lang
                        </span>
                        <span className="block truncate text-[11px]">
                          {repo.language ?? "—"}
                        </span>
                      </span>
                      <span className="min-w-0 border-2 border-black bg-muted px-2 py-1 text-center">
                        <span className="block truncate text-muted-foreground">
                          Stars
                        </span>
                        <span className="block truncate text-[11px]">
                          {repo.stargazers_count !== null
                            ? `⭐ ${repo.stargazers_count}`
                            : "Private"}
                        </span>
                      </span>
                      <span className="min-w-0 border-2 border-black bg-muted px-2 py-1 text-center">
                        <span className="block truncate text-muted-foreground">
                          Updated
                        </span>
                        <span className="block truncate text-[11px]">
                          {repo.updatedLabel}
                        </span>
                      </span>
                    </div>

                    {repo.homepage ? (
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          asChild
                          className="w-full justify-center border-4 border-black px-2 text-xs shadow-retro-sm uppercase"
                        >
                          <Link
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            GitHub Repo
                          </Link>
                        </Button>
                        <Button
                          asChild
                          variant="secondary"
                          className="w-full justify-center border-4 border-black px-2 text-xs shadow-retro-sm uppercase"
                        >
                          <Link
                            href={repo.homepage}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            Live Site
                          </Link>
                        </Button>
                      </div>
                    ) : (
                      <Button
                        asChild
                        className="w-full justify-center border-4 border-black text-xs shadow-retro-sm uppercase"
                      >
                        <Link
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          GitHub Repo
                        </Link>
                      </Button>
                    )}
                  </Card.Content>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      ) : null}

      {repos.length > 0 && visible.length === 0 ? (
        <div className="border-4 border-black bg-muted p-6 text-center font-black uppercase shadow-retro">
          No projects found for this search and filter.
        </div>
      ) : null}

      {!compact && visible.length > 0 ? (
        <div className="flex flex-wrap items-center justify-center gap-2 border-4 border-black bg-card p-3 shadow-retro-sm">
          <Button
            variant="secondary"
            className="border-4 border-black uppercase"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          >
            Prev
          </Button>

          <span className="min-w-28 border-2 border-black bg-muted px-3 py-2 text-center text-xs font-black uppercase">
            Page {safePage} / {totalPages} · {visible.length} Projects
          </span>

          <Button
            variant="secondary"
            className="border-4 border-black uppercase"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((prev) => Math.min(totalPages, prev + 1))
            }
          >
            Next
          </Button>
        </div>
      ) : null}
    </section>
  );
}
