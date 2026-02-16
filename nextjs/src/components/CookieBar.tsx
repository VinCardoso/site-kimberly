"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSplash } from "@/context/SplashContext";

const COOKIE_CONSENT_KEY = "kimberly_cookie_consent";

export function CookieBar() {
  const { showCookieBar } = useSplash();
  const [visible, setVisible] = useState(true);
  const [hasConsent, setHasConsent] = useState<boolean | null>(null);

  useEffect(() => {
    setHasConsent(!!(typeof window !== "undefined" && localStorage.getItem(COOKIE_CONSENT_KEY)));
  }, []);

  if (!showCookieBar || hasConsent === null || hasConsent) return null;

  const handleAccept = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    }
    setVisible(false);
  };

  const handleReject = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(COOKIE_CONSENT_KEY, "rejected");
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--deep-olive)] px-4 py-4 text-[var(--cream-clean)] shadow-[0_-4px_20px_rgba(0,0,0,0.15)] sm:px-6"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-sm leading-relaxed">
              Ao clicar em &quot;Aceitar todos os cookies&quot;, você concorda com o
              armazenamento de cookies no seu dispositivo para melhorar a navegação,
              analisar o uso e auxiliar em nossas ações de marketing.{" "}
              <Link
                href="/politica-privacidade"
                className="underline hover:no-underline"
              >
                Veja nossa Política de Privacidade
              </Link>
              .
            </p>
            <div className="flex flex-shrink-0 gap-3">
              <button
                type="button"
                onClick={handleReject}
                className="rounded border border-[var(--cream-clean)]/50 px-4 py-2 font-body text-sm font-medium transition hover:bg-[var(--cream-clean)]/10"
              >
                Rejeitar
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="rounded bg-[var(--cream-clean)] px-4 py-2 font-body text-sm font-medium text-[var(--deep-olive)] transition hover:opacity-90"
              >
                Aceitar todos os cookies
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
