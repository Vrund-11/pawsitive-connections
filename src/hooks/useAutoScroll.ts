import { useEffect, useRef } from 'react';

/**
 * Smoothly scrolls the referenced element into view when `trigger` flips truthy.
 * Use one ref per booking section.
 */
export function useAutoScrollOn<T extends HTMLElement>(trigger: unknown, deps: unknown[] = []) {
  const ref = useRef<T | null>(null);
  const lastTrigger = useRef<unknown>(undefined);

  useEffect(() => {
    if (lastTrigger.current === trigger) return;
    lastTrigger.current = trigger;
    if (trigger && ref.current) {
      // small delay so the freshly-revealed section measures correctly
      requestAnimationFrame(() => {
        ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, ...deps]);

  return ref;
}
