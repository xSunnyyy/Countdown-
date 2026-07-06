export interface TimeRemaining {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

export function getTimeRemaining(targetISO: string, now: number = Date.now()): TimeRemaining {
  const target = new Date(targetISO).getTime()
  const totalMs = target - now
  const isPast = totalMs <= 0
  const abs = Math.abs(totalMs)

  const days = Math.floor(abs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((abs / (1000 * 60)) % 60)
  const seconds = Math.floor((abs / 1000) % 60)

  return { totalMs, days, hours, minutes, seconds, isPast }
}

export function formatDateLabel(targetISO: string): string {
  const date = new Date(targetISO)
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatTimeLabel(targetISO: string): string {
  const date = new Date(targetISO)
  return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function pad2(n: number): string {
  return n.toString().padStart(2, '0')
}
