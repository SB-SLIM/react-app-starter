import { defineConfig } from 'tsup'
import { baseConfig } from '../../scripts/getTsupConfig'

export default defineConfig({
  ...baseConfig({ entry: ['src/index.ts'] }),
  // The whole library is client-side (MUI/Emotion). Preserve the RSC client
  // boundary in the emitted bundle so Next.js treats it as a client module.
  banner: { js: "'use client'" },
})
