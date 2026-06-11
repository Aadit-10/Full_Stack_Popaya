import { useState, useEffect } from "react";

/**
 * Custom hook to manage search query state and provide a debounced version.
 * @param {string} initialValue - The initial search query.
 * @param {number} delay - Debounce delay in milliseconds.
 */
export function useSearch(initialValue = "", delay = 300) {
  const [searchQuery, setSearchQuery] = useState(initialValue);
  const [debouncedQuery, setDebouncedQuery] = useState(initialValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, delay);

    // Clean up timeout if user keeps typing
    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery, delay]);

  return {
    searchQuery,
    setSearchQuery,
    debouncedQuery
  };
}
