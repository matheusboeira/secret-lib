import { useEffect, useState } from 'react'
import { useCallbackRefs } from 'secret-lib'

const TICK_MS = 2000

export const UseCallbackRefsBasic = () => {
  const [count, setCount] = useState(0)
  const [ticks, setTicks] = useState<number[]>([])

  const { onTick } = useCallbackRefs({
    onTick: () => setTicks((current) => [count, ...current].slice(0, 4))
  })

  useEffect(() => {
    const interval = setInterval(() => onTick?.(), TICK_MS)

    return () => clearInterval(interval)
  }, [onTick])

  return (
    <div className="flex flex-col items-center gap-4">
      <button type="button" onClick={() => setCount((current) => current + 1)}>
        Count: {count}
      </button>
      <span className="text-sm text-zinc-500">
        Every 2s the interval reads the latest count:{' '}
        {ticks.join(', ') || 'waiting...'}
      </span>
    </div>
  )
}
