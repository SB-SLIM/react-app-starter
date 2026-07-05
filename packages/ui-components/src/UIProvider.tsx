'use client'

// React Imports
import { useState } from 'react'
import type { ReactNode } from 'react'

// Emotion Imports
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'
import type { EmotionCache } from '@emotion/cache'

// Third-party Imports
import stylisRTLPlugin from 'stylis-plugin-rtl'

// Settings Imports
import { SettingsProvider } from '@core/contexts/settingsContext'
import type { Settings } from '@core/contexts/settingsContext'
import type { Direction, Mode, SystemMode } from '@core/types'

// Theme Provider (client)
import ThemeProvider from './theme'

export type UIProviderProps = {
  children: ReactNode
  /** Text direction. 'rtl' enables the Emotion RTL stylis plugin. Default 'ltr'. */
  direction?: Direction
  /** System colour scheme used for the SSR-safe first paint. Default 'light'. */
  systemMode?: SystemMode
  /** Forced initial mode (light | dark | system). */
  mode?: Mode
  /** Persisted settings (e.g. hydrated from a cookie). `{}` / null = library defaults. */
  settingsCookie?: Settings | null
}

// Emotion cache: `prepend: true` keeps MUI styles at the top of <head> so
// Tailwind utilities (imported after) can win. RTL swaps the stylis plugin.
const createEmotionCache = (direction: Direction): EmotionCache =>
  createCache({
    key: direction === 'rtl' ? 'rtl' : 'mui',
    prepend: true,
    stylisPlugins: direction === 'rtl' ? [stylisRTLPlugin] : [],
  })

/**
 * Framework-neutral (React / Vite) provider for the design system.
 * Composes the Emotion cache, the settings context and the MUI theme.
 * For Next.js App Router use the dedicated Next entry instead.
 */
const UIProvider = ({
  children,
  direction = 'ltr',
  systemMode = 'light',
  mode,
  settingsCookie = null,
}: UIProviderProps) => {
  const [cache] = useState<EmotionCache>(() => createEmotionCache(direction))

  return (
    <CacheProvider value={cache}>
      <SettingsProvider settingsCookie={settingsCookie} mode={mode}>
        <ThemeProvider direction={direction} systemMode={systemMode}>
          {children}
        </ThemeProvider>
      </SettingsProvider>
    </CacheProvider>
  )
}

export default UIProvider
