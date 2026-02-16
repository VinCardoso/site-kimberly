import { TransitionLink } from "@/components/TransitionLink";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "outline" | "filled";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  href,
  children,
  variant = "outline",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 font-body text-sm font-medium transition duration-300 ease-in-out";

  const variants = {
    outline:
      "border-2 border-[var(--emerald-shadow)] text-[var(--emerald-shadow)] hover:bg-[var(--emerald-shadow)] hover:text-white",
    filled:
      "bg-[var(--emerald-shadow)] text-white hover:bg-[var(--deep-olive)]",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <TransitionLink href={href} className={combinedClassName}>
        {children}
      </TransitionLink>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClassName}
    >
      {children}
    </button>
  );
}
