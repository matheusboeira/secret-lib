import { createStore } from '../../../core/stores/create-store'
import type { UseDisclosureReturn } from '../../../hooks'
import type { AutocompleteRefs } from '../hooks/use-refs'

export type AutocompleteState<T> = {
  items: T[]
  selectedItems: T[]
  filteredItems: T[]
  search: string
  disclosure: UseDisclosureReturn | null
  refs: AutocompleteRefs | null
  onTrashItem: (item: T) => void
}

export function createAutocompleteStore<T>() {
  return createStore<AutocompleteState<T>>({
    items: [],
    selectedItems: [],
    filteredItems: [],
    search: '',
    disclosure: null,
    refs: null,
    onTrashItem: () => {}
  })
}
