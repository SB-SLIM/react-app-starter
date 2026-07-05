'use client'

// Load the MUI theme module augmentations (customShadows, customBorderRadius,
// mainColorChannels, custom palette, `tonal` variants) into the build graph so
// the `as Theme` cast in the theme factory resolves in the emitted .d.ts.
import './theme/types'

// Provider (React / Vite) — Emotion cache + settings + MUI theme
export { default as UIProvider } from './UIProvider'
export type { UIProviderProps } from './UIProvider'

// Theme provider (client) + theme factory
export { default as ThemeProvider } from './theme'
export { default as coreTheme } from './@core/theme'

// Settings context
export type { Settings } from './@core/contexts/settingsContext'
export { useSettings } from './@core/hooks/useSettings'

// Shared design-system types
export type {
  Mode,
  Skin,
  SystemMode,
  Direction,
  Layout,
  ThemeColor,
} from './@core/types'

// Generic hooks
export * from './hooks'

// Layout components (BlankLayout, MainLayout, Header, Sidebar, Footer, LandingHeader)
export * from './layout'
