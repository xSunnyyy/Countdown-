import type { Countdown } from '../types/countdown'
import { deletePhoto } from './photoStore'

const COUNTDOWNS_KEY = 'countdown:countdowns:v1'

export function loadCountdowns(): Countdown[] {
  try {
    const raw = localStorage.getItem(COUNTDOWNS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

export function saveCountdowns(countdowns: Countdown[]) {
  localStorage.setItem(COUNTDOWNS_KEY, JSON.stringify(countdowns))
}

/** Frees the IndexedDB photo blob backing a countdown's background, if any. */
export async function releaseCountdownPhoto(countdown: Countdown) {
  if (countdown.background.type === 'photo') {
    await deletePhoto(countdown.background.value)
  }
}

export function exportCountdownsAsJSON(countdowns: Countdown[]): string {
  return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), countdowns }, null, 2)
}

export interface ImportResult {
  countdowns: Countdown[]
  count: number
}

export function parseImportedJSON(json: string): ImportResult {
  const parsed = JSON.parse(json)
  const list: unknown = Array.isArray(parsed) ? parsed : parsed?.countdowns
  if (!Array.isArray(list)) {
    throw new Error('File does not contain a valid countdown list.')
  }
  const countdowns = list.filter(
    (item): item is Countdown =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Countdown).title === 'string' &&
      typeof (item as Countdown).targetDate === 'string',
  )
  return { countdowns, count: countdowns.length }
}
