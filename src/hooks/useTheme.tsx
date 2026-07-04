import { useEffect } from "react";
import { useThemeStore } from "../store/themeStore"
import { THEME } from "../constants/theme";

export const useTheme = () => {
    const theme = useThemeStore((state) => state.theme);
    const toggleTheme = useThemeStore((state) => state.toggleTheme);

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === THEME.DARK
        )
    }, [theme]);

    return {
        theme,
        toggleTheme
    }
}