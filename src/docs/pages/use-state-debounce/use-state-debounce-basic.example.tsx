import { useStateDebounce } from 'secret-lib'

export const UseStateDebounceBasic = () => {
  const [value, setValue, { debouncedValue, isDebouncing }] = useStateDebounce({
    defaultValue: '',
    delay: 600
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <input
        value={value}
        placeholder="Type something..."
        onChange={(event) => setValue(event.target.value)}
      />
      <div className="grid grid-cols-2 gap-x-4 text-sm">
        <span className="text-zinc-500">Value</span>
        <span>{value || '-'}</span>
        <span className="text-zinc-500">Debounced</span>
        <span>{isDebouncing ? '...' : debouncedValue || '-'}</span>
      </div>
    </div>
  )
}
