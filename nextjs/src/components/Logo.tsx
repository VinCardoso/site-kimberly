"use client";

type LogoProps = {
  /** Cor da logo: bege (creme) para fundo escuro, verde para fundo claro */
  variant?: "bege" | "verde";
  className?: string;
};

export function Logo({ variant = "bege", className = "" }: LogoProps) {
  const bgColor = variant === "bege" ? "var(--cream-clean)" : "var(--deep-olive)";

  return (
    <div
      role="img"
      aria-label="Kimberly Barreto Advocacia"
      className={`transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: bgColor,
        WebkitMask: "url(/logo-bege.svg) center/contain no-repeat",
        mask: "url(/logo-bege.svg) center/contain no-repeat",
      }}
    />
  );
}
