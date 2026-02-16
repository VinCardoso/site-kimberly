import { TransitionLink } from "@/components/TransitionLink";

interface CardProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export function Card({ children, href, className = "" }: CardProps) {
  const baseStyles =
    "rounded-xl border border-[var(--emerald-shadow)]/20 bg-white p-6 shadow-sm transition hover:shadow-md";

  const content = <div className={baseStyles}>{children}</div>;

  if (href) {
    return (
      <TransitionLink href={href} className={`block ${className}`}>
        {content}
      </TransitionLink>
    );
  }

  return <div className={className}>{content}</div>;
}
