import { useState } from 'react'
import { usePress } from 'secret-lib'

export const UsePressBasic = () => {
  const [lastEvent, setLastEvent] = useState('none')

  const pressProps = usePress({
    onPress: (event) => setLastEvent(event?.type ?? 'unknown')
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        {...pressProps}
        className="cursor-pointer select-none rounded-xl border border-zinc-200 px-8 py-6 text-sm outline-none focus-visible:outline-blue-500 dark:border-zinc-800"
      >
        Click, tap or focus and press Enter
      </div>
      <span className="text-sm text-zinc-500">Last press: {lastEvent}</span>
    </div>
  )
}
