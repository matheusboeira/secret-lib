import { useState } from 'react'
import { Tooltip } from 'secret-lib'

export const TooltipDisabled = () => {
  const [isDisabled, setIsDisabled] = useState(true)

  return (
    <div className="flex flex-col items-center gap-4">
      <Tooltip content="Now I am enabled" isDisabled={isDisabled}>
        <span className="rounded-lg border border-dashed border-zinc-400 px-6 py-4 text-sm">
          Hover me
        </span>
      </Tooltip>
      <button
        type="button"
        onClick={() => setIsDisabled((current) => !current)}
      >
        {isDisabled ? 'Enable tooltip' : 'Disable tooltip'}
      </button>
    </div>
  )
}
