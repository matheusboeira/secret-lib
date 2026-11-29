import { createContext } from 'react'
import type { CreateStoreReturn } from '../../../core/stores/create-store'

export const AutocompleteContext =
  createContext<CreateStoreReturn<unknown> | null>(null)
