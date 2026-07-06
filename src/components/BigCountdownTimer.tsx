import type { TimeRemaining } from '../lib/time'
import { pad2 } from '../lib/time'

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono text-4xl font-bold tabular-nums text-white drop-shadow-sm sm:text-5xl">
        {pad2(value)}
      </span>
      <span className="mt-1 text-[11px] font-medium uppercase tracking-widest text-white/70">
        {label}
      </span>
    </div>
  )
}

export function BigCountdownTimer({ remaining }: { remaining: TimeRemaining }) {
  if (remaining.isPast) {
    return (
      <div className="text-center">
        <p className="text-3xl font-bold text-white">🎉 It's here!</p>
        <p className="mt-1 text-sm text-white/70">This event has arrived</p>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5">
      <Unit value={remaining.days} label="Days" />
      <span className="mb-4 text-2xl font-light text-white/40">:</span>
      <Unit value={remaining.hours} label="Hrs" />
      <span className="mb-4 text-2xl font-light text-white/40">:</span>
      <Unit value={remaining.minutes} label="Min" />
      <span className="mb-4 text-2xl font-light text-white/40">:</span>
      <Unit value={remaining.seconds} label="Sec" />
    </div>
  )
}
