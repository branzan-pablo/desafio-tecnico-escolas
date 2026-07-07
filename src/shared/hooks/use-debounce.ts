import { useEffect, useState } from 'react';

// Returns a debounced copy of value that only updates after delay has elapsed
// without further changes. Used to keep the search filters snappy without
// re-running work on every keystroke.
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debounced;
}
