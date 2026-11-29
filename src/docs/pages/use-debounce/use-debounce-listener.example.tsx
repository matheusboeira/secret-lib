import { useState } from 'react'
import { useDebounce, useDebounceListener } from 'secret-lib'

const SAVE_EVENT = 'profile-save'

const NameField = () => {
  const [name, setName] = useState('')

  const { onDebounceChange } = useDebounce<[string]>({
    delay: 800,
    debounceEventName: SAVE_EVENT,
    onChange: () => undefined
  })

  return (
    <input
      value={name}
      placeholder="Your name"
      onChange={(event) => {
        setName(event.target.value)
        onDebounceChange(event.target.value)
      }}
    />
  )
}

const SaveStatus = () => {
  const isDebouncing = useDebounceListener({ debounceEventName: SAVE_EVENT })

  return (
    <span className="text-sm text-zinc-500">
      {isDebouncing ? 'Saving...' : 'All changes saved'}
    </span>
  )
}

export const UseDebounceListenerExample = () => {
  return (
    <div className="flex flex-col items-center gap-3">
      <NameField />
      <SaveStatus />
    </div>
  )
}
