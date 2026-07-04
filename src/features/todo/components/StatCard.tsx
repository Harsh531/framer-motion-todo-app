import { motion } from "framer-motion";

interface StatCardProps {
    label: string;
    value: number;
    icon?: React.ReactNode;
    color?: "default" | "success" | "warning";
}

export default function StatCard({
    label,
    value,
}: StatCardProps) {
    return (
        <motion.div
            layout
            whileHover={{
                y: -2,
                scale: 1.02,
            }}
            transition={{
                duration: 0.2,
            }}
            className="
        rounded-xl
        border
        border-zinc-200
        bg-white
        p-5
        shadow-sm
        transition-colors
        dark:border-zinc-800
        dark:bg-zinc-900
      "
        >
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {label}
            </p>

            <motion.h2
                key={value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="mt-2 text-3xl font-bold"
            >
                {value}
            </motion.h2>
        </motion.div>
    );
}