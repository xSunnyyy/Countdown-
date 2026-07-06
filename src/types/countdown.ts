export type BackgroundType = 'solid' | 'gradient' | 'wallpaper' | 'photo'

/** How a countdown's background should be painted, independent of the card/detail view rendering it. */
export interface BackgroundConfig {
  type: BackgroundType
  /**
   * - solid: a CSS color, e.g. "#7c3aed"
   * - gradient: a CSS `linear-gradient(...)` value
   * - wallpaper: an id into the built-in wallpaper catalog (see lib/wallpapers.ts)
   * - photo: a key into the local photo store (see lib/photoStore.ts)
   */
  value: string
  /** -100 (darker) to 100 (brighter); applied as a black/white overlay for text legibility. */
  brightness: number
  /** overlay blur in px, 0-20, for a frosted-glass legibility effect over busy images. */
  blur: number
}

export const CATEGORIES = [
  'Birthday',
  'Travel',
  'Bills',
  'Event',
  'Goal',
  'Custom',
] as const

export type CountdownCategory = (typeof CATEGORIES)[number]

export interface Countdown {
  id: string
  title: string
  description: string
  emoji: string
  category: CountdownCategory
  /** ISO 8601 timestamp, local date+time combined. */
  targetDate: string
  createdAt: string
  updatedAt: string
  pinned: boolean
  background: BackgroundConfig
}

export type CountdownInput = Omit<Countdown, 'id' | 'createdAt' | 'updatedAt'>

export const DEFAULT_BACKGROUND: BackgroundConfig = {
  type: 'gradient',
  value: 'linear-gradient(135deg, #7c3aed 0%, #4338ca 100%)',
  brightness: 0,
  blur: 0,
}
