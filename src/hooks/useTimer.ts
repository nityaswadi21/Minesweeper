import { useState, useEffect, useRef } from 'react'

export function useTimer(running: boolean) {
  const [ms, setMs] = useState(0)
  const startRef = useRef<number | null>(null)
  const pausedRef = useRef<number>(0)

  useEffect(() => {
    if (running) {
      startRef.current = Date.now() - pausedRef.current
      const id = setInterval(() => {
        setMs(Date.now() - (startRef.current ?? Date.now()))
      }, 100)
      return () => clearInterval(id)
    } else {
      if (startRef.current !== null) {
        pausedRef.current = Date.now() - startRef.current
      }
    }
  }, [running])

  function reset() {
    startRef.current = null
    pausedRef.current = 0
    setMs(0)
  }

  function format(millis: number) {
    const s = Math.floor(millis / 1000)
    const m = Math.floor(s / 60)
    return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  }

  return { ms, formatted: format(ms), reset }
}
