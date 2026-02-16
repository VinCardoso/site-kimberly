"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "@/context/TransitionContext";

type TransitionLinkProps = React.ComponentProps<typeof NextLink>;

export function TransitionLink({
  href,
  onClick,
  ...props
}: TransitionLinkProps) {
  const pathname = usePathname();
  const ctx = useTransition();
  const startTransition = ctx?.startTransition;
  const state = ctx?.state ?? "idle";

  const isInternal =
    typeof href === "string" &&
    href.startsWith("/") &&
    !href.startsWith("//");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isInternal && state === "idle" && startTransition) {
      const targetPath = typeof href === "string" ? href : (href as { pathname?: string }).pathname ?? "/";
      if (targetPath !== pathname) {
        e.preventDefault();
        startTransition(targetPath);
      }
    }
    onClick?.(e);
  };

  if (!isInternal || !startTransition) {
    return <NextLink href={href} onClick={onClick} {...props} />;
  }

  return <NextLink href={href} onClick={handleClick} {...props} />;
}
