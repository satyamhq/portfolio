import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ProjectSortOption =
  | "biggest"
  | "recent"
  | "stars-desc"
  | "name-asc";

type ProjectsState = {
  query: string;
  selectedCategory: string;
  selectedLanguage: string;
  sortBy: ProjectSortOption;
  setQuery: (query: string) => void;
  setSelectedCategory: (selectedCategory: string) => void;
  setSelectedLanguage: (selectedLanguage: string) => void;
  setSortBy: (sortBy: ProjectSortOption) => void;
};

export const useProjectsStore = create<ProjectsState>()(
  persist(
    (set) => ({
      query: "",
      selectedCategory: "All",
      selectedLanguage: "All",
      sortBy: "biggest",
      setQuery: (query) => set({ query }),
      setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
      setSelectedLanguage: (selectedLanguage) => set({ selectedLanguage }),
      setSortBy: (sortBy) => set({ sortBy }),
    }),
    {
      name: "satyam-projects-store",
      partialize: (state) => ({
        query: state.query,
        selectedCategory: state.selectedCategory,
        selectedLanguage: state.selectedLanguage,
        sortBy: state.sortBy,
      }),
    },
  ),
);
