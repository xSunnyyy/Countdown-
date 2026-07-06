import { useRef, useState } from 'react'
import type { BackgroundConfig, BackgroundType } from '../types/countdown'
import { SOLID_PRESETS, GRADIENT_PRESETS } from '../lib/colorPresets'
import { WALLPAPERS, WALLPAPER_CATEGORIES, wallpaperUrl } from '../lib/wallpapers'
import { savePhoto, deletePhoto, getPhotoUrl } from '../lib/photoStore'
import { BackgroundView } from './BackgroundView'

interface BackgroundPickerProps {
  value: BackgroundConfig
  onChange: (next: BackgroundConfig) => void
  previewTitle: string
  previewEmoji: string
}

const TABS: { id: BackgroundType; label: string }[] = [
  { id: 'gradient', label: 'Gradient' },
  { id: 'solid', label: 'Solid' },
  { id: 'wallpaper', label: 'Wallpaper' },
  { id: 'photo', label: 'Photo' },
]

export function BackgroundPicker({ value, onChange, previewTitle, previewEmoji }: BackgroundPickerProps) {
  const [tab, setTab] = useState<BackgroundType>(value.type)
  const [wallpaperCategory, setWallpaperCategory] = useState<string>(WALLPAPER_CATEGORIES[0])
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handlePhotoSelected(file: File) {
    setUploading(true)
    try {
      const previousKey = value.type === 'photo' ? value.value : undefined
      const key = await savePhoto(file)
      if (previousKey) await deletePhoto(previousKey)
      onChange({ ...value, type: 'photo', value: key })
      await getPhotoUrl(key)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200 dark:ring-white/10">
        <BackgroundView background={value} className="h-40 w-full">
          <div className="flex h-full flex-col justify-end p-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{previewEmoji || '📅'}</span>
              <p className="font-semibold text-white">{previewTitle || 'Your event'}</p>
            </div>
            <div className="mt-2 flex gap-1.5">
              {['00', '00', '00'].map((v, i) => (
                <div key={i} className="rounded-lg bg-white/15 px-2 py-1 font-mono text-sm font-bold text-white backdrop-blur-sm">
                  {v}
                </div>
              ))}
            </div>
          </div>
        </BackgroundView>
      </div>

      <div className="flex gap-1.5 rounded-full bg-slate-100 p-1 dark:bg-white/5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors ${
              tab === t.id
                ? 'bg-white text-slate-900 shadow-sm dark:bg-white/15 dark:text-white'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'gradient' && (
        <div className="grid grid-cols-4 gap-3">
          {GRADIENT_PRESETS.map((g) => (
            <button
              key={g}
              type="button"
              aria-label="Select gradient background"
              onClick={() => onChange({ ...value, type: 'gradient', value: g })}
              className={`h-14 rounded-xl ring-2 transition-transform active:scale-95 ${
                value.type === 'gradient' && value.value === g
                  ? 'ring-brand-500'
                  : 'ring-transparent'
              }`}
              style={{ backgroundImage: g }}
            />
          ))}
        </div>
      )}

      {tab === 'solid' && (
        <div className="grid grid-cols-6 gap-3">
          {SOLID_PRESETS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label="Select solid color background"
              onClick={() => onChange({ ...value, type: 'solid', value: c })}
              className={`h-10 w-10 rounded-full ring-2 transition-transform active:scale-90 ${
                value.type === 'solid' && value.value === c ? 'ring-brand-500' : 'ring-transparent'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <label className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[conic-gradient(from_0deg,red,yellow,lime,cyan,blue,magenta,red)] text-white ring-2 ring-transparent">
            <input
              type="color"
              className="h-0 w-0 opacity-0"
              value={value.type === 'solid' ? value.value : '#7c3aed'}
              onChange={(e) => onChange({ ...value, type: 'solid', value: e.target.value })}
            />
          </label>
        </div>
      )}

      {tab === 'wallpaper' && (
        <div className="space-y-3">
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {WALLPAPER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWallpaperCategory(cat)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                  wallpaperCategory === cat
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {WALLPAPERS.filter((w) => w.category === wallpaperCategory).map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onChange({ ...value, type: 'wallpaper', value: w.id })}
                className={`h-20 overflow-hidden rounded-xl bg-cover bg-center ring-2 transition-transform active:scale-95 ${
                  value.type === 'wallpaper' && value.value === w.id
                    ? 'ring-brand-500'
                    : 'ring-transparent'
                }`}
                style={{ backgroundImage: `url(${wallpaperUrl(w.id)})` }}
                aria-label={w.label}
              />
            ))}
          </div>
        </div>
      )}

      {tab === 'photo' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 py-6 text-sm font-medium text-slate-500 disabled:opacity-60 dark:border-white/15 dark:text-slate-400"
          >
            {uploading ? 'Processing…' : value.type === 'photo' ? 'Replace photo' : 'Upload a photo'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void handlePhotoSelected(file)
              e.target.value = ''
            }}
          />
          <p className="text-center text-xs text-slate-400">
            Photos are stored on this device only and optimized for fast loading.
          </p>
        </div>
      )}

      <div className="space-y-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Brightness</span>
            <span>{value.brightness > 0 ? `+${value.brightness}` : value.brightness}</span>
          </div>
          <input
            type="range"
            min={-100}
            max={100}
            value={value.brightness}
            onChange={(e) => onChange({ ...value, brightness: Number(e.target.value) })}
            className="mt-1 w-full accent-brand-600"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Blur overlay</span>
            <span>{value.blur}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={20}
            value={value.blur}
            onChange={(e) => onChange({ ...value, blur: Number(e.target.value) })}
            className="mt-1 w-full accent-brand-600"
          />
        </div>
      </div>
    </div>
  )
}
