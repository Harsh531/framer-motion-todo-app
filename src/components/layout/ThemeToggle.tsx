
import { useTheme } from '../../hooks/useTheme'
import { THEME } from '../../constants/theme';
import { motion } from "framer-motion"
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === THEME.DARK;

    return (
        <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={toggleTheme}
            className="rounded-lg border p-2"
        >
            {isDark ? (
                <Sun size={20} />
            ) : (
                <Moon size={20} />
            )}
        </motion.button>
    )
}
