export function Section({
  children,
  className = "",
  variant = "white",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "cream" | "dark";
}) {
  const variants = {
    white: "bg-white text-[var(--deep-olive)]",
    cream: "bg-[var(--cream-clean)] text-[var(--deep-olive)]",
    dark: "bg-[var(--deep-olive)] text-[var(--cream-clean)]",
  };

  return (
    <section
      data-section-theme={variant === "dark" ? "dark" : "light"}
      className={`py-16 md:py-24 ${variants[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
