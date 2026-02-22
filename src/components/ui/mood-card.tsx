"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface MoodCardProps extends HTMLMotionProps<"button"> {
    mood: string;
    iconName: string; // Using Material Symbols icon name
    delay?: number;
}

export function MoodCard({ mood, iconName, delay = 0, className, ...props }: MoodCardProps) {
    return (
        <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay,
                ease: [0.16, 1, 0.3, 1]
            }}
            whileHover={{
                y: -2,
                scale: 1.02,
                transition: { duration: 0.2, ease: "easeOut" }
            }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-all soft-glow",
                className
            )}
            {...props}
        >
            <span className="material-symbols-outlined text-primary">{iconName}</span>
            {mood}
        </motion.button>
    );
}
