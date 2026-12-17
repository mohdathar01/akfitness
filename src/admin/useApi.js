import { useCallback, useEffect, useState } from 'react'
import { api } from '../lib/api'

/** Loads `path` (with `query`) and reloads whenever they change. Pass a null path to skip. */
export function useApi(path, query) {
  const key = JSON.stringify(query || {})
  const [tick, setTick] = useState(0)
  const reqKey = `${path}|${key}|${tick}`
  const [result, setResult] = useState({ key: null, data: null, error: null })

  useEffect(() => {
    if (!path) return
    const ctrl = new AbortController()
    api(path, { query: JSON.parse(key), signal: ctrl.signal })
      .then((data) => setResult({ key: reqKey, data, error: null }))
      .catch((err) => err.name !== 'AbortError' && setResult((r) => ({ key: reqKey, data: r.data, error: err.message })))
    return () => ctrl.abort()
  }, [path, key, reqKey])

  const reload = useCallback(() => setTick((t) => t + 1), [])
  const done = result.key === reqKey
  // While a new request runs, keep showing the previous data (no flicker).
  return { data: result.data, error: done ? result.error : null, loading: Boolean(path) && !done, reload }
}

/** Keeps a value from updating until the user stops typing. */
export function useDebounced(value, ms = 350) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return v
}
