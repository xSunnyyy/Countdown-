import type { BackgroundConfig } from './countdown'

export type ThemeMode = 'system' | 'light' | 'dark'

export interface AppSettings {
  theme: ThemeMode
  backgroundAnimations: boolean
  reduceMotion: boolean
  notificationsEnabled: boolean
  /** When set, new countdowns start from this background instead of the built-in default. */
  defaultBackground: BackgroundConfig | null
  /** When true, every countdown is forced to use defaultBackground (a single shared look). */
  useSameBackgroundForAll: boolean
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  backgroundAnimations: true,
  reduceMotion: false,
  notificationsEnabled: false,
  defaultBackground: null,
  useSameBackgroundForAll: false,
}
