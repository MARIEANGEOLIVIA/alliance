import { useContext } from 'react'
import { AppContext } from './AppContextObject'

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp doit être utilisé à l’intérieur de AppProvider.')
  }
  return ctx
}
