"use client";

import { animate, stagger } from "animejs";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/retroui/Badge";
import { BentoCard, BentoGrid } from "@/components/retroui/Bento";
import { BarChart } from "@/components/retroui/charts/BarChart";
import { LineChart } from "@/components/retroui/charts/LineChart";
import type { GitHubOverviewPayload } from "@/lib/portfolio-types";

export function GithubOverviewBento({
  stats,
}: {
  stats: GitHubOverviewPayload | null;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const cards = Array.from(
      root.querySelectorAll("[data-gh-card]"),
    ) as HTMLElement[];
    const pills = Array.from(
      root.querySelectorAll("[data-gh-pill]"),
    ) as HTMLElement[];

    if (cards.length > 0) {
      animate(cards, {
        opacity: [0, 1],
        translateY: [10, 0],
        delay: stagger(40, { start: 50 }),
        duration: 320,
        ease: "outCubic",
      });
    }

    if (pills.length > 0) {
      animate(pills, {
        opacity: [0, 1],
        scale: [0.92, 1],
        delay: stagger(35, { start: 260 }),
        duration: 380,
        ease: "outBack",
      });
    }
  }, []);

  if (!stats) {
    return null;
  }

  const categoryChartData = stats.categories.map((item) => ({
    category:
      item.category === "Big Projects / Products"
        ? "Products"
        : item.category === "AI / Hackathon / Product Builds"
          ? "AI & Builds"
          : "Learning",
    repos: item.repos,
  }));

  return (
    <div ref={sectionRef}>
      <BentoGrid className="mx-auto w-full">
        <BentoCard
          data-gh-card
          className="sm:col-span-2 lg:col-span-4 self-start"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-2xl uppercase">GitHub Snapshot</p>
            <span className="border-2 border-black bg-muted px-2 py-1 text-xs font-black uppercase">
              @{stats.username} · Checked {stats.checkedDate}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Badge
              data-gh-pill
              variant="surface"
              className="justify-center border-2 border-black bg-[#b7ff66] px-3 py-3 text-center text-sm font-black uppercase text-black"
            >
              Total Repos {stats.totalRepositories}
            </Badge>
            <Badge
              data-gh-pill
              variant="surface"
              className="justify-center border-2 border-black bg-[#8cf5ff] px-3 py-3 text-center text-sm font-black uppercase text-black"
            >
              Public {stats.publicRepos}
            </Badge>
            <Badge
              data-gh-pill
              variant="surface"
              className="justify-center border-2 border-black bg-[#c6a8ff] px-3 py-3 text-center text-sm font-black uppercase text-black"
            >
              Private {stats.privateRepos}
            </Badge>
            <Badge
              data-gh-pill
              variant="surface"
              className="justify-center border-2 border-black bg-[#ffd146] px-3 py-3 text-center text-sm font-black uppercase text-black"
            >
              Public Stars {stats.totalPublicStars}
            </Badge>
          </div>
        </BentoCard>

        <BentoCard
          data-gh-card
          className="sm:col-span-2 lg:col-span-2 self-start min-h-96 h-full"
        >
          <p className="font-display text-2xl uppercase">
            Top Public Repos by Stars
          </p>
          <p className="mt-1 text-xs font-bold uppercase text-muted-foreground">
            Most starred: {stats.mostStarredRepo.name} (⭐
            {stats.mostStarredRepo.stars})
          </p>
          <div className="mt-3 h-72 w-full">
            <BarChart
              data={stats.topRepositories}
              index="name"
              categories={["stars"]}
              className="h-72"
              isAnimationActive={false}
              fillColors={["var(--chart-1)"]}
              strokeColors={["var(--foreground)"]}
              valueFormatter={(value) => `${value}★`}
            />
          </div>
        </BentoCard>

        <BentoCard
          data-gh-card
          className="sm:col-span-2 lg:col-span-2 self-start min-h-96 h-full"
        >
          <p className="font-display text-2xl uppercase">
            Languages Across Projects
          </p>
          <p className="mt-1 text-xs font-bold uppercase text-muted-foreground">
            Primary language distribution across tagged repositories
          </p>
          <div className="mt-3 h-72 w-full">
            <BarChart
              data={stats.languages}
              index="language"
              categories={["repos"]}
              className="h-72 w-full"
              alignment="horizontal"
              isAnimationActive={false}
              horizontalYAxisWidth={96}
              fillColors={["var(--chart-2)"]}
              strokeColors={["var(--foreground)"]}
              valueFormatter={(value) => `${value}`}
            />
          </div>
        </BentoCard>

        <BentoCard
          data-gh-card
          className="sm:col-span-2 lg:col-span-2 self-start min-h-96 h-full"
        >
          <p className="font-display text-2xl uppercase">
            2026 Repo Updates by Month
          </p>
          <div className="mt-3 h-72 w-full">
            <LineChart
              data={stats.monthlyActivity}
              index="month"
              categories={["repos"]}
              className="h-72"
              isAnimationActive={false}
              strokeColors={["var(--chart-1)"]}
              valueFormatter={(value) => `${value}`}
            />
          </div>
        </BentoCard>

        <BentoCard
          data-gh-card
          className="sm:col-span-2 lg:col-span-2 self-start min-h-96 h-full"
        >
          <p className="font-display text-2xl uppercase">
            Repositories by Category
          </p>
          <div className="mt-3 h-72 w-full">
            <BarChart
              data={categoryChartData}
              index="category"
              categories={["repos"]}
              className="h-72"
              alignment="horizontal"
              horizontalYAxisWidth={96}
              isAnimationActive={false}
              fillColors={["var(--chart-3)"]}
              strokeColors={["var(--foreground)"]}
              valueFormatter={(value) => `${value}`}
            />
          </div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
