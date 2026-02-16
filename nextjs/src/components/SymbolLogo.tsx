"use client";

type SymbolLogoProps = {
  variant?: "bege" | "verde";
  className?: string;
  style?: React.CSSProperties;
};

export function SymbolLogo({ variant = "bege", className = "", style: styleProp }: SymbolLogoProps) {
  const bgColor = variant === "bege" ? "var(--cream-clean)" : "var(--deep-olive)";

  return (
    <div
      role="img"
      aria-hidden
      className={`transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: bgColor,
        WebkitMask: "url(/simbolo-bege.svg) center/contain no-repeat",
        mask: "url(/simbolo-bege.svg) center/contain no-repeat",
        ...styleProp,
      }}
    />
  );
}
