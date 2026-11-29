import { useEffect, useRef } from 'react'
import { isEqual } from '../../../core/utils/is-equal'

type SyncEntryConfig<T> = {
  externalState: T
  internalState: T
  onExternalChange: (externalState: T) => void
  onInternalChange?: (internalState: T) => void
  compareFn?: (a: T, b: T) => boolean
  skipInitialSync?: boolean
}

type SyncStatesMap = Record<string, SyncEntryConfig<any>>
type PreviousValue = { external: unknown; internal: unknown }

const isSingleEntry = (
  config: SyncEntryConfig<any> | SyncStatesMap
): config is SyncEntryConfig<any> => 'externalState' in config

export function useSyncStates<T>(config: SyncEntryConfig<T>): void
export function useSyncStates<TMap extends SyncStatesMap>(config: TMap): void

export function useSyncStates(config: SyncEntryConfig<any> | SyncStatesMap) {
  const entries: SyncStatesMap = isSingleEntry(config)
    ? { __default__: config }
    : config

  const isMounted = useRef(false)
  const previous = useRef<Record<string, PreviousValue>>({})

  useEffect(() => {
    const firstRun = !isMounted.current

    for (const key of Object.keys(entries)) {
      const {
        externalState,
        internalState,
        onExternalChange,
        onInternalChange,
        compareFn = isEqual,
        skipInitialSync = true
      } = entries[key]

      const prev = previous.current?.[key]

      if (!prev) {
        previous.current[key] = {
          external: externalState,
          internal: internalState
        }
        continue
      }

      const areStatesSynced = compareFn(internalState, externalState)

      if (!(firstRun && skipInitialSync)) {
        const externalChanged = !compareFn(prev.external, externalState)
        const internalChanged = !compareFn(prev.internal, internalState)

        if (externalChanged) {
          onExternalChange(externalState)
        }

        if (internalChanged && !areStatesSynced && onInternalChange) {
          onInternalChange(internalState)
        }
      }

      previous.current[key] = {
        external: externalState,
        internal: internalState
      }
    }

    isMounted.current = true
  })
}
