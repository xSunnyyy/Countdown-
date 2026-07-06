export interface Wallpaper {
  id: string
  label: string
  category:
    | 'Nature'
    | 'Mountains'
    | 'Beach'
    | 'Cities'
    | 'Space'
    | 'Abstract'
    | 'Holidays'
    | 'Minimal'
}

export const WALLPAPERS: Wallpaper[] = [
  { id: 'nature-forest', label: 'Forest', category: 'Nature' },
  { id: 'nature-meadow', label: 'Meadow', category: 'Nature' },
  { id: 'mountains-dawn', label: 'Mountain Dawn', category: 'Mountains' },
  { id: 'mountains-mist', label: 'Misty Peaks', category: 'Mountains' },
  { id: 'beach-sunset', label: 'Sunset Shore', category: 'Beach' },
  { id: 'beach-lagoon', label: 'Blue Lagoon', category: 'Beach' },
  { id: 'city-skyline', label: 'Skyline', category: 'Cities' },
  { id: 'city-night', label: 'City Lights', category: 'Cities' },
  { id: 'space-nebula', label: 'Nebula', category: 'Space' },
  { id: 'space-stars', label: 'Starfield', category: 'Space' },
  { id: 'abstract-waves', label: 'Waves', category: 'Abstract' },
  { id: 'abstract-blobs', label: 'Blobs', category: 'Abstract' },
  { id: 'abstract-mesh', label: 'Mesh', category: 'Abstract' },
  { id: 'holiday-snow', label: 'Snowfall', category: 'Holidays' },
  { id: 'holiday-lights', label: 'Fairy Lights', category: 'Holidays' },
  { id: 'minimal-soft', label: 'Soft Fade', category: 'Minimal' },
  { id: 'minimal-paper', label: 'Paper', category: 'Minimal' },
]

export const WALLPAPER_CATEGORIES = [
  'Nature',
  'Mountains',
  'Beach',
  'Cities',
  'Space',
  'Abstract',
  'Holidays',
  'Minimal',
] as const

export function wallpaperUrl(id: string) {
  return `/wallpapers/${id}.svg`
}

export function getWallpaper(id: string) {
  return WALLPAPERS.find((w) => w.id === id)
}
