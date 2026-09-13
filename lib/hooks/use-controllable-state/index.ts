import { type SetStateAction, useCallback, useRef, useState } from 'react'

type ControllableStateProps<T> = {
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange
}: ControllableStateProps<T>) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = value !== undefined
  const currentValue = isControlled ? value : internalValue
  const currentValueRef = useRef(currentValue)
  const onChangeRef = useRef(onChange)

  currentValueRef.current = currentValue
  onChangeRef.current = onChange

  const setValue = useCallback(
    (next: SetStateAction<T>) => {
      const nextValue =
        typeof next === 'function'
          ? (next as (previous: T) => T)(currentValueRef.current)
          : next

      if (!isControlled) {
        setInternalValue(nextValue)
      }

      onChangeRef.current?.(nextValue)
    },
    [isControlled]
  )

  return [currentValue, setValue] as const
}
