const KEY = 'countdown:confetti-seen:v1'

function loadSeen(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY)
    return new Set(raw ? JSON.parse(raw) : [])
  } catch {
    return new Set()
  }
}

export function hasSeenConfetti(id: string): boolean {
  return loadSeen().has(id)
}

export function markConfettiSeen(id: string) {
  const seen = loadSeen()
  seen.add(id)
  localStorage.setItem(KEY, JSON.stringify([...seen]))
}
