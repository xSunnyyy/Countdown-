function pad(n: number): string {
  return n.toString().padStart(2, '0')
}

export function toDateInputValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function toTimeInputValue(date: Date): string {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function combineDateTime(dateStr: string, timeStr: string): string {
  const time = timeStr || '00:00'
  const local = new Date(`${dateStr}T${time}:00`)
  return local.toISOString()
}
