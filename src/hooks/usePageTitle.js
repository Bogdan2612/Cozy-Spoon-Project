import { useEffect } from 'react'

/** Sets document.title for the current page (helps screen-reader and browser-tab users). */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Cozy Spoon` : 'Cozy Spoon - recipe finder'
  }, [title])
}
