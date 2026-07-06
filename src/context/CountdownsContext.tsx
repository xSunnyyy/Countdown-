import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { BackgroundConfig, Countdown, CountdownInput } from '../types/countdown'
import { loadCountdowns, releaseCountdownPhoto, saveCountdowns } from '../lib/storage'

interface CountdownsContextValue {
  countdowns: Countdown[]
  addCountdown: (input: CountdownInput) => Countdown
  updateCountdown: (id: string, input: CountdownInput) => void
  deleteCountdown: (id: string) => void
  togglePinned: (id: string) => void
  getCountdown: (id: string) => Countdown | undefined
  replaceAll: (countdowns: Countdown[]) => void
  setBackgroundForAll: (background: BackgroundConfig, exceptId?: string) => void
}

const CountdownsContext = createContext<CountdownsContextValue | null>(null)

function makeId(): string {
  if ('randomUUID' in crypto) return crypto.randomUUID()
  return `cd_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

export function CountdownsProvider({ children }: { children: ReactNode }) {
  const [countdowns, setCountdowns] = useState<Countdown[]>(() => loadCountdowns())

  useEffect(() => {
    saveCountdowns(countdowns)
  }, [countdowns])

  const addCountdown = useCallback((input: CountdownInput) => {
    const now = new Date().toISOString()
    const next: Countdown = { ...input, id: makeId(), createdAt: now, updatedAt: now }
    setCountdowns((prev) => [...prev, next])
    return next
  }, [])

  const updateCountdown = useCallback((id: string, input: CountdownInput) => {
    setCountdowns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, ...input, updatedAt: new Date().toISOString() } : c,
      ),
    )
  }, [])

  const deleteCountdown = useCallback((id: string) => {
    setCountdowns((prev) => {
      const target = prev.find((c) => c.id === id)
      if (target) void releaseCountdownPhoto(target)
      return prev.filter((c) => c.id !== id)
    })
  }, [])

  const togglePinned = useCallback((id: string) => {
    setCountdowns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)),
    )
  }, [])

  const getCountdown = useCallback(
    (id: string) => countdowns.find((c) => c.id === id),
    [countdowns],
  )

  const replaceAll = useCallback((next: Countdown[]) => {
    setCountdowns(next)
  }, [])

  const setBackgroundForAll = useCallback((background: BackgroundConfig, exceptId?: string) => {
    const stamp = new Date().toISOString()
    setCountdowns((prev) =>
      prev.map((c) => (c.id === exceptId ? c : { ...c, background, updatedAt: stamp })),
    )
  }, [])

  const value = useMemo(
    () => ({
      countdowns,
      addCountdown,
      updateCountdown,
      deleteCountdown,
      togglePinned,
      getCountdown,
      replaceAll,
      setBackgroundForAll,
    }),
    [
      countdowns,
      addCountdown,
      updateCountdown,
      deleteCountdown,
      togglePinned,
      getCountdown,
      replaceAll,
      setBackgroundForAll,
    ],
  )

  return <CountdownsContext.Provider value={value}>{children}</CountdownsContext.Provider>
}

export function useCountdowns() {
  const ctx = useContext(CountdownsContext)
  if (!ctx) throw new Error('useCountdowns must be used within CountdownsProvider')
  return ctx
}
