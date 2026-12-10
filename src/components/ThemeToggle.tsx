import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:h-10 sm:w-10 dark:border-[#27272A] dark:bg-[#111111] dark:text-white dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
