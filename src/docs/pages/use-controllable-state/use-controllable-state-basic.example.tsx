import { useState } from 'react'
import { useControllableState } from 'secret-lib'

type CounterProps = {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
}

const Counter = ({ value, defaultValue = 0, onChange }: CounterProps) => {
  const [count, setCount] = useControllableState({
    value,
    defaultValue,
    onChange
  })

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => setCount((current) => current - 1)}>
        -
      </button>
      <span className="w-8 text-center text-sm tabular-nums">{count}</span>
      <button type="button" onClick={() => setCount((current) => current + 1)}>
        +
      </button>
    </div>
  )
}

export const UseControllableStateBasic = () => {
  const [count, setCount] = useState(10)

  return (
    <div className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-3 text-sm">
      <span className="text-zinc-500">Uncontrolled</span>
      <Counter defaultValue={5} />
      <span className="text-zinc-500">Controlled ({count})</span>
      <Counter value={count} onChange={setCount} />
    </div>
  )
}
