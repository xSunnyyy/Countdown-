import { useRef, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { useSettings } from '../context/SettingsContext'
import { useCountdowns } from '../context/CountdownsContext'
import type { ThemeMode } from '../types/settings'
import { exportCountdownsAsJSON, parseImportedJSON } from '../lib/storage'

function SettingRow({
  title,
  description,
  control,
}: {
  title: string
  description?: string
  control: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium">{title}</p>
        {description && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {control}
    </div>
  )
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-brand-600' : 'bg-slate-300 dark:bg-white/15'
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

export function SettingsScreen() {
  const { settings, updateSettings } = useSettings()
  const { countdowns, replaceAll } = useCountdowns()
  const [status, setStatus] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleNotificationsToggle(next: boolean) {
    if (!next) {
      updateSettings({ notificationsEnabled: false })
      return
    }
    if (typeof Notification === 'undefined') {
      setStatus('Notifications are not supported in this browser.')
      return
    }
    const permission = await Notification.requestPermission()
    if (permission === 'granted') {
      updateSettings({ notificationsEnabled: true })
      setStatus(null)
    } else {
      setStatus('Notification permission was denied.')
    }
  }

  function handleExport() {
    const json = exportCountdownsAsJSON(countdowns)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `countdowns-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  function handleImportFile(file: File) {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const { countdowns: imported, count } = parseImportedJSON(String(reader.result))
        const merge = window.confirm(
          `Found ${count} countdown(s) in this file. Press OK to merge with your existing countdowns, or Cancel to replace them entirely.`,
        )
        if (merge) {
          const existingIds = new Set(countdowns.map((c) => c.id))
          const merged = [...countdowns, ...imported.filter((c) => !existingIds.has(c.id))]
          replaceAll(merged)
        } else {
          replaceAll(imported)
        }
        setStatus(`Imported ${count} countdown(s).`)
      } catch {
        setStatus('That file could not be read as a countdown export.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div>
      <PageHeader title="Settings" />

      <div className="safe-x space-y-6 px-4 py-5">
        <section>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Appearance</h2>
          <div className="rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
            <SettingRow
              title="Theme"
              control={
                <div className="flex gap-1 rounded-full bg-slate-100 p-1 dark:bg-white/10">
                  {(['system', 'light', 'dark'] as ThemeMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateSettings({ theme: mode })}
                      className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                        settings.theme === mode
                          ? 'bg-white text-slate-900 shadow-sm dark:bg-white/20 dark:text-white'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              }
            />
          </div>
        </section>

        <section>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Motion</h2>
          <div className="divide-y divide-slate-100 rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-200 dark:divide-white/10 dark:bg-white/5 dark:ring-white/10">
            <SettingRow
              title="Background animations"
              description="Parallax and transition effects on the detail screen"
              control={
                <Toggle
                  checked={settings.backgroundAnimations}
                  onChange={(v) => updateSettings({ backgroundAnimations: v })}
                  label="Background animations"
                />
              }
            />
            <SettingRow
              title="Reduce motion"
              description="Minimize animation for accessibility"
              control={
                <Toggle
                  checked={settings.reduceMotion}
                  onChange={(v) => updateSettings({ reduceMotion: v })}
                  label="Reduce motion"
                />
              }
            />
          </div>
        </section>

        <section>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Notifications</h2>
          <div className="rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
            <SettingRow
              title="Reminders"
              description="Notify me when a countdown reaches zero while the app is open"
              control={
                <Toggle
                  checked={settings.notificationsEnabled}
                  onChange={handleNotificationsToggle}
                  label="Reminders"
                />
              }
            />
          </div>
        </section>

        <section>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Backgrounds</h2>
          <div className="rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
            <SettingRow
              title="Use one background for all"
              description="New and existing countdowns share your last chosen background"
              control={
                <Toggle
                  checked={settings.useSameBackgroundForAll}
                  onChange={(v) => updateSettings({ useSameBackgroundForAll: v })}
                  label="Use one background for all"
                />
              }
            />
          </div>
        </section>

        <section>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Your data</h2>
          <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Countdowns are stored only on this device. Export a backup or move them to another device as JSON.
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleExport}
                className="flex-1 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 active:scale-95 dark:bg-white/10 dark:text-white"
              >
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 active:scale-95 dark:bg-white/10 dark:text-white"
              >
                Import JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleImportFile(file)
                  e.target.value = ''
                }}
              />
            </div>
            {status && <p className="pt-1 text-xs text-brand-600 dark:text-brand-300">{status}</p>}
          </div>
        </section>

        <p className="pb-6 text-center text-xs text-slate-400">Countdown · installable PWA</p>
      </div>
    </div>
  )
}
