import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  const handleHashChange = () => {
    window.scrollTo({ top: 0 })
    onChange()
  }

  window.addEventListener('hashchange', handleHashChange)

  return () => window.removeEventListener('hashchange', handleHashChange)
}

const readSlug = () => window.location.hash.replace(/^#\/?/, '')

export const useHashSlug = () => useSyncExternalStore(subscribe, readSlug)
