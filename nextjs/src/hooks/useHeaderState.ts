"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Ponto inicial (scrollY=0): logo vertical, header alto. Ponto final: logo horizontal, header compacto. */
const SCROLL_PROGRESS_END = 80;
const THEME_THROTTLE_MS = 50;

function getSectionTheme(): "dark" | "light" {
  const sections = document.querySelectorAll<HTMLElement>("[data-section-theme]");
  const checkY = 60;
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= checkY && rect.bottom >= checkY) {
      return (section.dataset.sectionTheme as "dark" | "light") ?? "dark";
    }
  }
  return "dark";
}

/**
 * Retorna scrollProgress (0 a 1): 0 = topo da página, 1 = scrollou até SCROLL_PROGRESS_END.
 * Usado para animação contínua do header (altura, logo) em vez de "pular" entre estados.
 */
export function useHeaderState() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDarkBackground, setIsDarkBackground] = useState(true);
  const themeThrottleRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const progress = Math.min(1, Math.max(0, y / SCROLL_PROGRESS_END));
      setScrollProgress(progress);

      // Tema: no topo sempre escuro; ao rolar, throttle para atualizar sem piscar
      if (y < SCROLL_PROGRESS_END) {
        setIsDarkBackground(true);
      } else {
        const now = Date.now();
        if (!themeThrottleRef.current || now - themeThrottleRef.current >= THEME_THROTTLE_MS) {
          themeThrottleRef.current = now;
          setIsDarkBackground(getSectionTheme() === "dark");
        }
      }
    };

    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [pathname]);

  return { scrollProgress, isDarkBackground };
}
