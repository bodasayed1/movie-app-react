import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyTheme } from "../utils/applyTheme";

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: "dark",
      toggleTheme: () => {
        const newTheme = get().theme === "dark" ? "light" : "dark";
        applyTheme(newTheme);
        set({ theme: newTheme });
      },
    }),
    {
      name: "golden-frame-theme",
    },
  ),
);

applyTheme(useThemeStore.getState().theme);