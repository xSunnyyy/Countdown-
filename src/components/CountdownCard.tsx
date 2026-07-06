import { useNavigate } from 'react-router-dom'
import type { Countdown } from '../types/countdown'
import { useNow } from '../context/NowContext'
import { formatDateLabel, getTimeRemaining, pad2 } from '../lib/time'
import { BackgroundView } from './BackgroundView'

interface CountdownCardProps {
  countdown: Countdown
  featured?: boolean
  onTogglePin?: (id: string) => void
}

function TimeChip({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-[3.2rem] flex-col items-center rounded-xl bg-white/15 px-2 py-1.5 backdrop-blur-sm">
      <span className="font-mono text-lg font-bold leading-none tabular-nums text-white">
        {pad2(value)}
      </span>
      <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-white/70">
        {label}
      </span>
    </div>
  )
}

export function CountdownCard({ countdown, featured = false, onTogglePin }: CountdownCardProps) {
  const navigate = useNavigate()
  const now = useNow()
  const remaining = getTimeRemaining(countdown.targetDate, now)

  const createdMs = new Date(countdown.createdAt).getTime()
  const targetMs = new Date(countdown.targetDate).getTime()
  const totalSpan = Math.max(targetMs - createdMs, 1)
  const elapsed = Math.min(Math.max(now - createdMs, 0), totalSpan)
  const progress = remaining.isPast ? 1 : elapsed / totalSpan

  return (
    <button
      type="button"
      onClick={() => navigate(`/countdown/${countdown.id}`)}
      className={`group relative block w-full overflow-hidden rounded-3xl text-left shadow-lg shadow-slate-900/10 transition-transform active:scale-[0.98] dark:shadow-black/30 ${
        featured ? 'h-56' : 'h-40'
      } animate-slide-up`}
    >
      <BackgroundView background={countdown.background} className="h-full w-full">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={featured ? 'text-3xl' : 'text-2xl'}>{countdown.emoji || '📅'}</span>
              <div>
                <p className={`font-semibold text-white ${featured ? 'text-lg' : 'text-base'} line-clamp-1`}>
                  {countdown.title}
                </p>
                <p className="text-xs text-white/75">{formatDateLabel(countdown.targetDate)}</p>
              </div>
            </div>
            {onTogglePin && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onTogglePin(countdown.id)
                }}
                aria-label={countdown.pinned ? 'Unpin countdown' : 'Pin countdown'}
                aria-pressed={countdown.pinned}
                className="rounded-full bg-black/20 p-1.5 text-white/90 backdrop-blur-sm active:scale-90"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill={countdown.pinned ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M12 2l1.8 5.4L19 9l-4.2 3.6L16 18l-4-2.6L8 18l1.2-5.4L5 9l5.2-1.6L12 2z" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </div>

          {countdown.category && (
            <span className="w-fit rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white/80 backdrop-blur-sm">
              {countdown.category}
            </span>
          )}

          <div>
            {remaining.isPast ? (
              <div className="rounded-xl bg-black/25 px-3 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                🎉 It's here!
              </div>
            ) : (
              <div className="flex gap-1.5">
                <TimeChip value={remaining.days} label="days" />
                <TimeChip value={remaining.hours} label="hrs" />
                <TimeChip value={remaining.minutes} label="min" />
                {featured && <TimeChip value={remaining.seconds} label="sec" />}
              </div>
            )}

            {!remaining.isPast && (
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-[width] duration-1000"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </BackgroundView>
    </button>
  )
}
