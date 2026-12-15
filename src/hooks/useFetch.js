import { useCallback, useEffect, useState } from 'react'

/**
 * Custom hook for loading data.
 * `loader(signal)` must return a promise and should be stable (module function or useCallback),
 * because the request is repeated every time `loader` changes.
 * Returns { data, loading, error, reload } - the three states every request needs.
 */
export function useFetch(loader) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((previous) => ({ ...previous, loading: true, error: null }))

    loader(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ data: null, loading: false, error })
      })

    // cleanup: cancel the request if the component unmounts or `loader` changes
    return () => controller.abort()
  }, [loader, attempt])

  const reload = useCallback(() => setAttempt((count) => count + 1), [])

  return { ...state, reload }
}
