import { useState } from 'react'
import { Tooltip } from 'secret-lib'

export const TooltipClick = () => {
  const [count, setCount] = useState(0)

  return (
    <Tooltip
      content={`Clicked ${count} times`}
      onClick={() => setCount((current) => current + 1)}
    >
      <span className="cursor-pointer select-none rounded-lg border border-dashed border-zinc-400 px-6 py-4 text-sm">
        Click me
      </span>
    </Tooltip>
  )
}
