import { useEffect, useState, type RefObject } from 'react';

/** True while the element is in the viewport and the tab is visible. */
export function useElementVisible<T extends Element>(ref: RefObject<T | null>): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let intersecting = true;
    let pageVisible = !document.hidden;
    const sync = () => setVisible(intersecting && pageVisible);

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        intersecting = entry.isIntersecting;
        sync();
      });

    if (observer) {
      observer.observe(el);
    } else {
      intersecting = true;
      sync();
    }

    const handleVisibilityChange = () => {
      pageVisible = !document.hidden;
      sync();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [ref]);

  return visible;
}
