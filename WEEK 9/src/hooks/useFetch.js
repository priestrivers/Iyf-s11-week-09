import { useState, useEffect, useCallback } from 'react';

/**
 * Fetches JSON from `url` and tracks loading/error state.
 * Re-fetches automatically whenever `url` changes.
 * Exposes `refetch` so callers can retry after an error.
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => setReloadToken((t) => t + 1), []);

  useEffect(() => {
    if (!url) return;

    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const json = await response.json();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Something went wrong');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url, reloadToken]);

  return { data, loading, error, refetch };
}

export default useFetch;
