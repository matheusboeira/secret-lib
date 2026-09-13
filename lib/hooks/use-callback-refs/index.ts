import { useRef } from 'react'

export function useCallbackRefs<
  T extends Record<string, (...args: any[]) => any>
>(callbacks: Partial<T>): Partial<T> {
  const refs = useRef<Partial<T>>(callbacks)
  const stableCallbacksRef = useRef<Partial<T>>({})

  refs.current = callbacks

  for (const key in callbacks) {
    if (!stableCallbacksRef.current[key]) {
      stableCallbacksRef.current[key] = ((...args: any[]) =>
        refs.current[key]?.(...args)) as T[typeof key]
    }
  }

  return stableCallbacksRef.current
}
