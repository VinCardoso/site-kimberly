"use client";

/**
 * Padrão de linhas entrelaçadas da identidade Kimberly (pattern.svg).
 * Representa relações que se cruzam e conectam em fases da vida.
 * Animação sutil de movimento contínuo.
 */
export function HeroPatternBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.2]"
      aria-hidden
    >
      <div
        className="w-full animate-hero-pattern"
        style={{
          height: "calc(100% + 750px)",
          backgroundImage: "url('/pattern.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "600px",
          backgroundPosition: "0 0",
        }}
      />
    </div>
  );
}
