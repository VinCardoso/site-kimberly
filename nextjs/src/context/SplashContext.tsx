"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "kimberly_splash_completed";

type SplashContextType = {
  splashComplete: boolean;
  setSplashComplete: () => void;
  showCookieBar: boolean;
};

const SplashContext = createContext<SplashContextType | null>(null);

export function SplashProvider({ children }: { children: React.ReactNode }) {
  const [splashComplete, setSplashCompleteState] = useState(false);
  const [showCookieBar, setShowCookieBar] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const completed = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) === "true";
    setSplashCompleteState(completed);
    setMounted(true);
  }, []);

  const setSplashComplete = useCallback(() => {
    setSplashCompleteState(true);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, "true");
    }
    // Cookie bar aparece por último, com pequeno delay após o splash
    setTimeout(() => setShowCookieBar(true), 400);
  }, []);

  return (
    <SplashContext.Provider
      value={{
        splashComplete: mounted ? splashComplete : false,
        setSplashComplete,
        showCookieBar,
      }}
    >
      {children}
    </SplashContext.Provider>
  );
}

export function useSplash() {
  const ctx = useContext(SplashContext);
  if (!ctx) throw new Error("useSplash must be used within SplashProvider");
  return ctx;
}

export function useSplashComplete() {
  const ctx = useContext(SplashContext);
  return ctx?.splashComplete ?? true;
}
