import { useState, useEffect } from 'react';

/**
 * Behaves like useState, but persists the value to localStorage
 * under `key` and restores it on mount.
 */
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // localStorage unavailable (private browsing, quota, etc.) — fail quietly
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
