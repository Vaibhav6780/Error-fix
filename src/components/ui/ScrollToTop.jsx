// ./src/components/ui/ScrollToTop.jsx
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const posRef = useRef(new Map()); 
  const isPopRef = useRef(false);
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    // detect back/forward navigation
    const onPop = () => {
      isPopRef.current = true;
    };
    window.addEventListener("popstate", onPop);

    // save the scroll position when unloading / before refresh
    const beforeUnload = () => {
      posRef.current.set(window.location.pathname, window.scrollY);
    };
    window.addEventListener("beforeunload", beforeUnload);

    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, []);

  useEffect(() => {
    const prevPath = prevPathRef.current;

    // Save previous path's scroll position (so when we later go back we can restore).
    if (prevPath !== pathname) {
      posRef.current.set(prevPath, window.scrollY);
    }

    // If this navigation was caused by back/forward, restore saved position (if exists)
    if (isPopRef.current) {
      const saved = posRef.current.get(pathname) ?? 0;
      // small timeout to allow content/layout to render a bit (helps with lazy content)
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved, left: 0, behavior: "instant" });
      });
      isPopRef.current = false;
    } else {
      // Normal navigation (link click / navigate) -> jump to top
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }

    prevPathRef.current = pathname;
  }, [pathname]);

  return null;
}
