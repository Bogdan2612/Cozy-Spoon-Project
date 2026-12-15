import { useEffect, useState } from 'react'

/**
 * Custom hook: works like useState, but the value is also saved in localStorage,
 * so it survives a page reload. Used for the theme, language, favourites and own recipes.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored !== null) return JSON.parse(stored)
    } catch {
      // localStorage can be blocked or contain broken JSON: fall back to the initial value
    }
    return initialValue instanceof Function ? initialValue() : initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage is full or disabled: the app keeps working without saving
    }
  }, [key, value])

  return [value, setValue]
}
