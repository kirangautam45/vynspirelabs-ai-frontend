'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  resolvedTheme: 'light' | 'dark'
}

interface ThemeActions {
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

type ThemeStore = ThemeState & ThemeActions

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function applyTheme(theme: 'light' | 'dark') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(theme)
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'system',
      resolvedTheme: 'light',

      setTheme: (theme: Theme) => {
        const resolvedTheme = theme === 'system' ? getSystemTheme() : theme
        applyTheme(resolvedTheme)
        set({ theme, resolvedTheme })
      },

      toggleTheme: () => {
        const { theme, resolvedTheme } = get()
        if (theme === 'system') {
          const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
          applyTheme(newTheme)
          set({ theme: newTheme, resolvedTheme: newTheme })
        } else {
          const newTheme = theme === 'dark' ? 'light' : 'dark'
          applyTheme(newTheme)
          set({ theme: newTheme, resolvedTheme: newTheme })
        }
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const resolvedTheme =
            state.theme === 'system' ? getSystemTheme() : state.theme
          state.resolvedTheme = resolvedTheme
          applyTheme(resolvedTheme)
        }
      },
    },
  ),
)

// Initialize theme on client side
export function initializeTheme() {
  const { theme } = useThemeStore.getState()
  const resolvedTheme = theme === 'system' ? getSystemTheme() : theme
  applyTheme(resolvedTheme)
  useThemeStore.setState({ resolvedTheme })

  // Listen for system theme changes
  if (typeof window !== 'undefined') {
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', (e) => {
        const { theme } = useThemeStore.getState()
        if (theme === 'system') {
          const newResolvedTheme = e.matches ? 'dark' : 'light'
          applyTheme(newResolvedTheme)
          useThemeStore.setState({ resolvedTheme: newResolvedTheme })
        }
      })
  }
}
