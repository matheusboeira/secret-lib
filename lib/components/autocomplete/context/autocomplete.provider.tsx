import { useEffect, useId, useState } from 'react'
import { createStore } from '../../../core/stores/create-store'
import { useDisclosure } from '../../../hooks'
import { useClickOutside } from '../../../hooks/use-click-outside'
import type {
  AutocompleteContextProps,
  AutocompleteProviderProps
} from '../@types'
import { useFilteredItems } from '../hooks/use-filtered-items'
import { useReducerState } from '../hooks/use-reducer-state'
import { useAutocompleteRefs } from '../hooks/use-refs'
import { AutocompleteContext } from './autocomplete.context'

export function AutocompleteProvider<T>({
  items,
  selectedItems,
  allowCustomValues,
  children,
  classNames,
  description,
  isRequired,
  mode = 'multiple',
  placeholder = 'Search for...',
  emptyContent = 'No items found.',
  onSelectionChange
}: AutocompleteProviderProps<T>) {
  const state = useReducerState<T>(
    { items, selectedItems, mode },
    { onSelectionChange }
  )
  const disclosure = useDisclosure()
  const refs = useAutocompleteRefs()
  const search = state.search?.toLowerCase().trim()
  const filteredItems = useFilteredItems(state.items, search)
  const autocompleteId = useId()

  useClickOutside({
    ref: refs.inputWrapperRef,
    handler: () => {
      disclosure.onOpenChange()
      refs.inputRef.current?.focus()
    },
    isEnabled: disclosure.isOpen
  })

  const [store] = useState(() =>
    createStore<AutocompleteContextProps<T>>({
      disclosure,
      refs,
      filteredItems,
      allowCustomValues,
      autocompleteId,
      classNames,
      description,
      emptyContent,
      placeholder,
      isRequired,
      ...state
    })
  )

  useEffect(() => {
    store.set({
      items: state.items,
      selectedItems: state.selectedItems,
      disclosure,
      filteredItems
    })
  }, [state.items, state.selectedItems, store.set, disclosure, filteredItems])

  return (
    <AutocompleteContext.Provider value={store}>
      {children}
    </AutocompleteContext.Provider>
  )
}

AutocompleteProvider.displayName = 'SecretLib.AutocompleteProvider'
