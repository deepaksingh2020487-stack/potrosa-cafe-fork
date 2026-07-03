import { create } from "zustand";

export interface MenuCategory {
  id: number;
  name: string;
  sortOrder: number;
}

export interface MenuItem {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  isAvailable: boolean;
  sortOrder: number;
}

interface MenuState {
  categories: MenuCategory[];
  items: MenuItem[];
  activeCategory: number | null;
  searchQuery: string;
  setCategories: (categories: MenuCategory[]) => void;
  setItems: (items: MenuItem[]) => void;
  setActiveCategory: (id: number | null) => void;
  setSearchQuery: (query: string) => void;
  getFilteredItems: () => MenuItem[];
}

export const useMenuStore = create<MenuState>((set, get) => ({
  categories: [],
  items: [],
  activeCategory: null,
  searchQuery: "",

  setCategories: (categories) => set({ categories }),
  setItems: (items) => set({ items }),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  getFilteredItems: () => {
    const { items, activeCategory, searchQuery } = get();
    let filtered = items;

    if (activeCategory !== null) {
      filtered = filtered.filter((item) => item.categoryId === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      );
    }

    return filtered;
  },
}));
