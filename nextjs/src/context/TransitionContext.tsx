"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionState = "idle" | "covering" | "navigating" | "revealing";

type TransitionContextType = {
  state: TransitionState;
  startTransition: (href: string) => void;
  onCoverComplete: () => void;
  onRevealComplete: () => void;
};

const TransitionContext = createContext<TransitionContextType | null>(null);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<TransitionState>("idle");
  const pendingHref = useRef<string | null>(null);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (state === "navigating" && pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      setState("revealing");
    }
  }, [state, pathname]);

  const startTransition = useCallback(
    (href: string) => {
      if (href === pathname || state !== "idle") return;
      pendingHref.current = href;
      setState("covering");
    },
    [pathname, state]
  );

  const onCoverComplete = useCallback(() => {
    const href = pendingHref.current;
    if (!href) {
      setState("idle");
      return;
    }
    setState("navigating");
    router.push(href);
    pendingHref.current = null;
  }, [router]);

  const onRevealComplete = useCallback(() => {
    setState("idle");
    prevPathname.current = pathname;
  }, [pathname]);

  return (
    <TransitionContext.Provider
      value={{
        state,
        startTransition,
        onCoverComplete,
        onRevealComplete,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const ctx = useContext(TransitionContext);
  return ctx;
}
