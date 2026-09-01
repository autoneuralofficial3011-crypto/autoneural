import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * Wouter keeps the scroll position across route changes. Reset it on every
 * navigation, but leave in-page hash links alone.
 */
export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location]);

  return null;
}
