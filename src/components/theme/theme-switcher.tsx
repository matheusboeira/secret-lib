import { Moon, Sun } from 'lucide-react'
import { useShallow } from 'zustand/shallow'
import { useThemeStore } from './theme-initializer'

export const ThemeSwitcher = () => {
  const [theme, toggleTheme] = useThemeStore(
    useShallow((state) => [state.theme, state.toggleTheme])
  )
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white outline-none focus-visible:outline-blue-500"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}
