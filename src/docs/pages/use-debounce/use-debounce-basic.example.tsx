import { useState } from 'react'
import { useDebounce } from 'secret-lib'

export const UseDebounceBasic = () => {
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')

  const { isDebouncing, onDebounceChange } = useDebounce<[string]>({
    delay: 500,
    onChange: setQuery
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <input
        value={search}
        placeholder="Type to search..."
        onChange={(event) => {
          setSearch(event.target.value)
          onDebounceChange(event.target.value)
        }}
      />
      <span className="text-sm text-zinc-500">
        {isDebouncing ? 'Waiting for you to stop...' : `Query: "${query}"`}
      </span>
    </div>
  )
}
