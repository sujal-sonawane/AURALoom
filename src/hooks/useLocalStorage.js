import { useEffect, useState } from 'react'

/**
 * Persist state safely in localStorage with malformed-JSON recovery.
 */
export function useLocalStorage(key, initialValue, sanitize) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) {
        return initialValue
      }

      const parsed = JSON.parse(raw)
      return sanitize ? sanitize(parsed) : parsed
    } catch (err) {
      if (import.meta.env?.DEV) {
        console.warn(`Could not read "${key}" from localStorage. Recovering safely.`, err)
      }
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // Ignore storage quota or private-mode restrictions safely
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
