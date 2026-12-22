import { useEffect, useState } from 'react';

// Runs an API call whenever `key` changes and tracks loading and error states
export default function useFetch(apiCall, key) {
  const [state, setState] = useState({ data: null, loading: true, error: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // ignore responses that arrive late
    async function load() {
      setState({ data: null, loading: true, error: false });
      try {
        const data = await apiCall();
        if (active) setState({ data, loading: false, error: false });
      } catch {
        if (active) setState({ data: null, loading: false, error: true });
      }
    }
    load();
    return () => { active = false; };
  }, [key, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
