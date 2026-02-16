"use client";

type NameLogoProps = {
  variant?: "bege" | "verde";
  className?: string;
  style?: React.CSSProperties;
};

export function NameLogo({ variant = "bege", className = "", style: styleProp }: NameLogoProps) {
  const bgColor = variant === "bege" ? "var(--cream-clean)" : "var(--deep-olive)";

  return (
    <div
      role="img"
      aria-label="Kimberly Barreto Advocacia"
      className={`transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: bgColor,
        WebkitMask: "url(/parte-nome-logo.svg) center/contain no-repeat",
        mask: "url(/parte-nome-logo.svg) center/contain no-repeat",
        ...styleProp,
      }}
    />
  );
}
