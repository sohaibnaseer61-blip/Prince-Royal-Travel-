import { useEffect, useState } from 'react';

/**
 * Detects when the page <footer> is visible in the mobile viewport so
 * fixed right-edge floating controls tuck away smoothly without overlapping
 * mobile footer links, currency selectors, or official social buttons.
 */
export function useFooterInView(): boolean {
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const footerEl = document.querySelector('footer');
    if (!footerEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setFooterInView(entry.isIntersecting);
        }
      },
      {
        root: null,
        threshold: 0.06,
      }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return footerInView;
}
