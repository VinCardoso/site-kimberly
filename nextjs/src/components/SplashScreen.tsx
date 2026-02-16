"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useSplash } from "@/context/SplashContext";

const STORAGE_KEY = "kimberly_splash_completed";
const LOADING_DURATION_MS = 5000; // 5s para visualizar o efeito (voltar para 2500 em produção)
const LOGO_POSITION = "px-4 py-4 sm:px-6 lg:px-8";

export function SplashScreen() {
  const { setSplashComplete } = useSplash();
  const [skipSplash, setSkipSplash] = useState(false);

  useLayoutEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) === "true") {
      setSkipSplash(true);
      setSplashComplete();
    }
  }, [setSplashComplete]);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "sliding" | "done">("loading");

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.floor((elapsed / LOADING_DURATION_MS) * 100));
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setPhase("sliding");
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleSlideEnd = () => {
    setPhase("done");
    setSplashComplete();
  };

  if (skipSplash) return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-[var(--deep-olive)]"
          initial={false}
          animate={
            phase === "sliding"
              ? { y: "-100%" }
              : { y: 0 }
          }
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          onAnimationComplete={phase === "sliding" ? handleSlideEnd : undefined}
        >
          {/* Logo no topo esquerdo - mesma posição do header */}
          <div
            className={`absolute left-0 top-0 z-10 flex items-center ${LOGO_POSITION}`}
          >
            <Image
              src="/logo-bege-horizontal.svg"
              alt="Kimberly Barreto Advocacia"
              width={400}
              height={51}
              className="h-8 w-auto sm:h-9 [filter:brightness(0)_invert(1)]"
              priority
            />
          </div>

          {/* Símbolo subindo de baixo para cima */}
          <motion.div
            className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-end justify-center"
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: "15%", opacity: 1 }}
            transition={{
              duration: 1.4,
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.3,
            }}
          >
            <Image
              src="/simbolo-bege.svg"
              alt=""
              width={190}
              height={157}
              className="h-24 w-auto sm:h-32 md:h-40 lg:h-48"
              priority
            />
          </motion.div>

          {/* Loading % canto inferior direito */}
          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8">
            <span className="font-body text-sm font-medium text-white sm:text-base">
              Carregando {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
