import { useCallback, useEffect, useState } from 'react'

/** Counts down from `seconds` to 0; `restart()` starts it again. */
export function useCountdown(seconds) {
  const [remaining, setRemaining] = useState(seconds)
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((s) => {
        if (s <= 1) {
          clearInterval(id)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [runId])

  const restart = useCallback(() => {
    setRemaining(seconds)
    setRunId((n) => n + 1)
  }, [seconds])

  return { remaining, restart, done: remaining === 0 }
}
