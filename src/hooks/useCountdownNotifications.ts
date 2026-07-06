import { useEffect } from 'react'
import { useCountdowns } from '../context/CountdownsContext'
import { useNow } from '../context/NowContext'
import { useSettings } from '../context/SettingsContext'

const FIRED_KEY = 'countdown:notified:v1'

function loadFired(): Set<string> {
  try {
    const raw = localStorage.getItem(FIRED_KEY)
    return new Set(raw ? JSON.parse(raw) : [])
  } catch {
    return new Set()
  }
}

function markFired(id: string) {
  const fired = loadFired()
  fired.add(id)
  localStorage.setItem(FIRED_KEY, JSON.stringify([...fired]))
}

/**
 * Fires a local notification the moment a countdown reaches zero, as long as
 * this tab/app is open and notification permission was granted. There is no
 * backend, so reminders only fire while the app is running (foreground or
 * backgrounded service worker) — not after the device has fully closed it.
 */
export function useCountdownNotifications() {
  const { countdowns } = useCountdowns()
  const now = useNow()
  const { settings } = useSettings()

  useEffect(() => {
    if (!settings.notificationsEnabled) return
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return

    const fired = loadFired()
    for (const c of countdowns) {
      const target = new Date(c.targetDate).getTime()
      const isDue = target <= now && now - target < 60_000
      if (isDue && !fired.has(c.id)) {
        markFired(c.id)
        new Notification(`${c.emoji ? `${c.emoji} ` : ''}${c.title}`, {
          body: "It's time! This countdown has reached zero.",
          tag: c.id,
        })
      }
    }
  }, [countdowns, now, settings.notificationsEnabled])
}
