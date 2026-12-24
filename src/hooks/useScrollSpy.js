import { useEffect, useState } from "react";

/**
 * Tracks vertical scroll progress percentage, navbar elevation state,
 * and currently active section id for navigation highlighting.
 * @param {{ id: string }[]} items
 */
export function useScrollSpy(items) {
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
      setScrolled(y > 24);

      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  return { scrollPct, scrolled, activeNav };
}
