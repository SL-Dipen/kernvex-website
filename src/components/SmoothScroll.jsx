import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/** Inertia-based smooth scrolling (desktop) + scroll-to-top on route change. Disabled for reduced motion. */
let lenis = null;

/** Scroll to the top of the page (used by the logo and by links to the page you're already on). */
export function scrollToTop(smooth = true) {
  if (lenis) lenis.scrollTo(0, smooth ? { duration: 1.1 } : { immediate: true });
  else window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
}

// Always open at the top (hero) on load/refresh instead of the browser restoring the old position.
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

export default function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null; };
  }, []);

  useEffect(() => { scrollToTop(false); }, [pathname]);

  // Clicking a link to the page you're already on (logo, nav, footer) glides back to the top.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const url = new URL(a.href, window.location.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && !url.hash && url.search === window.location.search) {
        scrollToTop(true);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
