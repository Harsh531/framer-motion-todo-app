import { THEME, type Theme } from "../constants/theme";
import { create } from "zustand"
import { persist } from "zustand/middleware"

interface ThemeStore {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: THEME.LIGHT,

      toggleTheme: () => {
        const current = get().theme;

        set({
          theme:
            current === THEME.LIGHT
              ? THEME.DARK
              : THEME.LIGHT,
        });
      },

      setTheme: (theme) =>
        set({
          theme,
        }),
    }),
    {
      name: "motion-todo-theme",
    }
  )
);