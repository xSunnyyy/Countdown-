import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import confetti from 'canvas-confetti'
import { useCountdowns } from '../context/CountdownsContext'
import { useNow } from '../context/NowContext'
import { useSettings } from '../context/SettingsContext'
import { BackgroundView } from '../components/BackgroundView'
import { BigCountdownTimer } from '../components/BigCountdownTimer'
import { formatDateLabel, formatTimeLabel, getTimeRemaining } from '../lib/time'
import { hasSeenConfetti, markConfettiSeen } from '../lib/confettiSeen'

const BackIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2.2}>
    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const EditIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M12 20h9" strokeLinecap="round" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function CountdownDetailScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getCountdown } = useCountdowns()
  const { settings } = useSettings()
  const now = useNow()
  const [scrollY, setScrollY] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const wasPastRef = useRef<boolean | null>(null)

  const countdown = id ? getCountdown(id) : undefined
  const remaining = countdown ? getTimeRemaining(countdown.targetDate, now) : null

  useEffect(() => {
    if (!countdown) navigate('/', { replace: true })
  }, [countdown, navigate])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => setScrollY(el.scrollTop)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!countdown || !remaining) return

    const alreadySeen = hasSeenConfetti(countdown.id)
    if (remaining.isPast && (wasPastRef.current === false || !alreadySeen)) {
      markConfettiSeen(countdown.id)
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } })
    }
    wasPastRef.current = remaining.isPast
  }, [countdown, remaining])

  if (!countdown || !remaining) return null

  const animationsEnabled = settings.backgroundAnimations && !settings.reduceMotion
  const parallaxOffset = animationsEnabled ? scrollY * 0.35 : 0
  const heroOpacity = animationsEnabled ? Math.max(1 - scrollY / 260, 0.15) : 1

  return (
    <div className="relative h-screen overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${-parallaxOffset}px) scale(1.15)` }}
      >
        <BackgroundView background={countdown.background} className="h-full w-full" />
      </div>

      <div ref={scrollRef} className="safe-top safe-bottom safe-x relative h-full overflow-y-auto">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md active:scale-90"
          >
            <BackIcon />
          </button>
          <button
            type="button"
            onClick={() => navigate(`/edit/${countdown.id}`)}
            aria-label="Edit countdown"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md active:scale-90"
          >
            <EditIcon />
          </button>
        </div>

        <div
          className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center"
          style={{ opacity: heroOpacity }}
        >
          <span className="text-5xl">{countdown.emoji || '📅'}</span>
          <h1 className="mt-3 text-2xl font-bold text-white drop-shadow-sm">{countdown.title}</h1>
          <p className="mt-1 text-sm text-white/75">
            {formatDateLabel(countdown.targetDate)} · {formatTimeLabel(countdown.targetDate)}
          </p>

          <div className="mt-8 w-full rounded-3xl border border-white/20 bg-white/10 px-4 py-8 shadow-xl backdrop-blur-xl">
            <BigCountdownTimer remaining={remaining} />
          </div>
        </div>

        {(countdown.description || countdown.category) && (
          <div className="animate-fade-in mx-4 mb-8 rounded-3xl border border-white/20 bg-white/10 p-5 text-white shadow-lg backdrop-blur-xl">
            {countdown.category && (
              <span className="mb-2 inline-block rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide">
                {countdown.category}
              </span>
            )}
            {countdown.description && (
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/90">
                {countdown.description}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
