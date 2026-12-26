"use client";

import { useTheme } from "@/components/ThemeContext";
import CodeBackground from "@/components/ui/code-background";

/**
 * Full-viewport interactive CodeBackground mounted once globally behind all pages.
 * Uses pointer-events-none so scrolling, clicking, and text selection remain unaffected.
 */
export function GlobalCodeBackground() {
  const { theme, hydrated } = useTheme();
  const activeTheme = hydrated ? theme : "dark";

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <CodeBackground label="" theme={activeTheme} />
    </div>
  );
}
