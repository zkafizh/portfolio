"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Route changes must land at the top of the new page.
 * Next.js restores the previous scroll position for the target
 * layout (notably the #main element), which made primary-nav
 * clicks land mid-page. Hash navigation is left untouched so
 * in-page anchors (View gallery, skip link) keep working, and
 * browser Back/Forward keep their restored positions.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
}
