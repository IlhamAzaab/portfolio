"use client";

import { useTheme } from "next-themes";
import { useIsClient } from "@/lib/use-is-client";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsClient();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full glass transition-all duration-300 hover:scale-105 active:scale-95 ${className}`}
    >
      <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--accent)_35%,transparent),transparent_70%)]" />
      <AnimatePresence mode="wait" initial={false}>
        {mounted && (
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ y: -18, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 18, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {isDark ? (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.8} />
            ) : (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.8} />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
