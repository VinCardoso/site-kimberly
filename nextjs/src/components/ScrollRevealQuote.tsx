"use client";

import { useRef, useState, useEffect } from "react";

const QUOTE =
  "Por trás de cada processo, existem histórias que merecem ser tratadas com humanidade e rigor técnico.";

const TEXT_STYLES =
  "font-heading text-2xl font-normal leading-relaxed md:text-3xl lg:text-4xl";

const WORDS = QUOTE.split(/\s+/).filter(Boolean);

// O efeito só começa quando o texto já subiu um pouco (delay)
const DELAY_BEFORE_START = 0.40; // texto precisa estar 15% dentro da tela para começar
const SCROLL_RANGE = 0.25; // 25% da viewport de scroll para completar

export function ScrollRevealQuote() {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = quoteRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Progresso baseado no TEXTO da citação
      // 0 = topo do texto a 85% da tela (delay: precisa subir antes de começar)
      // 1 = topo do texto a 75% da tela (completo)
      const startY = vh * (1 - DELAY_BEFORE_START);
      const endY = vh * (1 - DELAY_BEFORE_START - SCROLL_RANGE);
      const progress = Math.max(
        0,
        Math.min(1, (startY - rect.top) / (startY - endY))
      );
      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="relative py-16 md:py-24"
      style={{ minHeight: "50vh" }}
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p
          ref={quoteRef}
          className={`inline-block text-left ${TEXT_STYLES}`}
        >
          {WORDS.map((word, i) => (
            <WordWithOverlay
              key={i}
              word={word}
              index={i}
              total={WORDS.length}
              progress={scrollProgress}
              isLast={i === WORDS.length - 1}
            />
          ))}
        </p>
      </div>
    </div>
  );
}

function WordWithOverlay({
  word,
  index,
  total,
  progress,
  isLast,
}: {
  word: string;
  index: number;
  total: number;
  progress: number;
  isLast: boolean;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const wordProgress = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  const opacity = wordProgress;

  return (
    <span className="relative inline-block align-baseline">
      <span className="text-[#a89888]">
        {word}
        {!isLast && "\u00A0"}
      </span>
      <span
        className="absolute left-0 top-0 text-[var(--deep-olive)] whitespace-nowrap transition-opacity duration-75"
        style={{ opacity }}
        aria-hidden
      >
        {word}
        {!isLast && "\u00A0"}
      </span>
    </span>
  );
}
